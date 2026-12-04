// Checks the built site before it ships. Run by `npm run build` (after `astro build`) or `npm run check`.
import fs from 'node:fs';
import path from 'node:path';

const SITE = 'https://www.kunj.company';
const ORG_ID = `${SITE}/#organization`;
const dist = path.resolve('dist');
const problems = [];
const add = (file, text) => { const p = `${file}: ${text}`; if (!problems.includes(p)) problems.push(p); };

if (!fs.existsSync(dist)) {
  console.error('No dist/ folder. Run `npx astro build` first.');
  process.exit(1);
}

const decode = (s) =>
  s
    ?.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
const attr = (tag, name) => decode(tag.match(new RegExp(`\\s${name}=(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'))?.slice(1).find((x) => x !== undefined));

const files = [];
(function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.prerender') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else files.push(full);
  }
})(dist);
const rel = (f) => path.relative(dist, f).split(path.sep).join('/');

// Every servable path: files as-is, and directories that hold an index.html.
const known = new Set();
for (const f of files) {
  const r = '/' + rel(f);
  known.add(r);
  if (r.endsWith('/index.html')) known.add(r.slice(0, -'index.html'.length));
}

// Founder-agreed content rules, checked in every served text file:
// - the studio never names who is behind it, and never calls itself a one-person team;
// - no GitHub links or mentions anywhere;
// - "open source" (and licences, source code) only on the Cycler and LMusic product pages and their sub-pages;
// - location is "Kerala": no city.
const OPEN_OK = /^products\/(cycler|lmusic)\//;
for (const f of files.filter((x) => /\.(html|txt|xml|md|json|webmanifest)$/.test(x))) {
  const r = rel(f);
  if (/^[0-9a-f]{32}\.txt$/.test(r)) continue;
  // The Buy Me a Coffee page URL carries the account's username; it is the one allowed exception.
  const text = fs.readFileSync(f, 'utf8').replaceAll('buymeacoffee.com/abhiramnj', 'buymeacoffee.com/<account>');
  const near = (m) => text.slice(Math.max(0, m.index - 50), m.index + 50).replace(/\s+/g, ' ');
  for (const [re, why] of [
    [/abhiram|twilight\s?abhi|twilighty/i, 'names the founder'],
    [/one[- ]person|solo (studio|founder|developer)|one-man|a team of one/i, 'describes the team size'],
    [/github/i, 'mentions GitHub'],
    [/kochi/i, 'names a city (say "Kerala")'],
  ]) {
    const m = text.match(re);
    if (m) add(r, `${why}: "…${near(m)}…"`);
  }
  if (!OPEN_OK.test(r) && !/^llms(-full)?\.txt$/.test(r)) {
    const m = text.match(/open[- ]source|source code|\bMIT\b|\bAGPL\b|licen[cs]e(?!d? to)/i);
    if (m) add(r, `mentions open source/licensing outside the Cycler and LMusic pages: "…${near(m)}…"`);
  }
}

const pages = files.filter((f) => f.endsWith('.html'));
const titles = new Map();
const descriptions = new Map();
const indexable = new Set();
const dates = new Map();

// "Kunj" must always be followed by "Company" in visible text. Allowed: "kunj.company", "Kunj Co" (accepted short form),
// the word quoted when it is the subject ("Kunj" means small) and the meaning sentence from site.ts ("Kunj means small").
const BARE_KUNJ = /\bKunj\b(?!\s+Company|\.company|-Company|\s+Co\b|\s+means\b)/g;
const QUOTE_BEFORE = /["“‘'«]$/;

for (const file of pages) {
  const name = rel(file);
  const html = fs.readFileSync(file, 'utf8');
  const is404 = name === '404.html';
  const lang = html.match(/<html[^>]*\slang="([^"]+)"/)?.[1];
  const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1]);
  const metaDesc = [...html.matchAll(/<meta\b[^>]*>/g)].map((m) => m[0]).find((t) => attr(t, 'name') === 'description');
  const desc = metaDesc && attr(metaDesc, 'content');
  const robots = [...html.matchAll(/<meta\b[^>]*>/g)].map((m) => m[0]).find((t) => attr(t, 'name') === 'robots');
  const noindex = /noindex/i.test((robots && attr(robots, 'content')) ?? '');
  const canonicalTag = [...html.matchAll(/<link\b[^>]*>/g)].map((m) => m[0]).find((t) => attr(t, 'rel') === 'canonical');
  const canonical = canonicalTag && attr(canonicalTag, 'href');
  const url = SITE + '/' + name.replace(/index\.html$/, '');

  if (lang !== 'en') add(name, `<html lang> must be "en" (found ${lang ?? 'none'})`);
  if (!title) add(name, 'no <title>');
  else if (!is404 && (title.length < 30 || title.length > 60)) add(name, `title is ${title.length} characters (30 to 60): "${title}"`);
  if (!desc) add(name, 'no meta description');
  else if (!is404 && (desc.length < 120 || desc.length > 160)) add(name, `description is ${desc.length} characters (120 to 160): "${desc}"`);
  if ((html.match(/<h1[\s>]/g) || []).length !== 1) add(name, `needs exactly one <h1> (found ${(html.match(/<h1[\s>]/g) || []).length})`);

  // Images: alt (may be empty for decoration) and explicit dimensions to prevent layout shift.
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    const src = attr(m[0], 'src') ?? '?';
    if (attr(m[0], 'alt') === undefined) add(name, `<img src="${src}"> has no alt`);
    if (!attr(m[0], 'width') || !attr(m[0], 'height')) add(name, `<img src="${src}"> needs width and height`);
  }

  // Internal links must resolve to a built file.
  for (const m of html.matchAll(/\shref=(?:"(\/[^"]*)"|'(\/[^']*)')/g)) {
    const href = decode(m[1] ?? m[2]);
    if (href.startsWith('//')) continue;
    const target = decodeURI(href.replace(/[#?].*$/, ''));
    if (target.startsWith('/_astro/')) continue;
    if (!known.has(target)) add(name, `broken internal link ${href}`);
  }

  // Share image must exist in dist.
  const ogTag = [...html.matchAll(/<meta\b[^>]*>/g)].map((m) => m[0]).find((t) => attr(t, 'property') === 'og:image');
  const og = ogTag && attr(ogTag, 'content');
  if (!og) add(name, 'no og:image');
  else if (!og.startsWith(SITE + '/')) add(name, `og:image is not on ${SITE}: ${og}`);
  else if (!known.has(og.slice(SITE.length))) add(name, `og:image ${og.slice(SITE.length)} was not built`);

  // Structured data: valid JSON-LD with the Organization node in its @graph.
  const blocks = [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
  let hasOrg = false;
  for (const b of blocks) {
    try {
      const data = JSON.parse(b[1]);
      if ((data['@graph'] ?? []).some((n) => n['@id'] === ORG_ID)) hasOrg = true;
    } catch (e) {
      add(name, `JSON-LD is not valid JSON (${e.message})`);
    }
  }
  if (!blocks.length) add(name, 'no JSON-LD structured data');
  else if (!hasOrg) add(name, `no JSON-LD @graph includes ${ORG_ID}`);

  // Brand name in visible text.
  const visible = decode(
    [title ?? '', html.replace(/<head[\s\S]*?<\/head>/, ' ').replace(/<(script|style|svg|template)\b[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ')]
      .join(' ')
      .replace(/https?:\/\/\S+/g, ' '),
  ).replace(/\s+/g, ' ');
  for (const m of visible.matchAll(BARE_KUNJ)) {
    if (QUOTE_BEFORE.test(visible.slice(0, m.index))) continue;
    add(name, `"Kunj" without "Company": "…${visible.slice(Math.max(0, m.index - 40), m.index + 40).trim()}…"`);
  }

  // Streaming services are never named on the web (LMusic rule): say "online sources".
  const svc = html.match(/you\s?tube|yt\s?music|jio\s?saavn|saavn|spotify/i);
  if (svc) add(name, `names a streaming service ("${svc[0]}"); write "online sources"`);

  if (is404) continue;
  if (canonical !== url) add(name, `canonical is ${canonical ?? 'missing'}, expected ${url}`);
  if (title) {
    if (titles.has(title)) add(name, `same title as ${titles.get(title)}`);
    titles.set(title, name);
  }
  if (desc) {
    if (descriptions.has(desc)) add(name, `same description as ${descriptions.get(desc)}`);
    descriptions.set(desc, name);
  }
  if (!noindex) {
    indexable.add(url);
    // Date signals: JSON-LD WebPage dateModified and the visible "Updated" <time> must agree (sitemap checked below).
    const ld = html.match(/"@id":"[^"]*#webpage"[^]*?"dateModified":"([^"]+)"/)?.[1] ?? html.match(/"dateModified":"([^"]+)"[^]*?"@id":"[^"]*#webpage"/)?.[1];
    const visible = html.match(/class="updated"[^>]*>[^<]*<time datetime="([^"]+)"/)?.[1];
    dates.set(url, { ld: ld?.slice(0, 10), visible: visible?.slice(0, 10) });
    if (ld && visible && ld.slice(0, 10) !== visible.slice(0, 10)) add(name, `visible Updated date ${visible} differs from JSON-LD dateModified ${ld}`);
    if (!fs.existsSync(path.join(path.dirname(file), 'index.md'))) add(name, 'no Markdown copy (index.md)');
  }
}

// Required files.
for (const needed of ['robots.txt', 'llms.txt', 'llms-full.txt', 'sitemap-index.xml', 'sitemap.xml', 'rss.xml', 'urls.txt', '404.html', 'site.webmanifest', 'favicon.svg', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png']) {
  if (!fs.existsSync(path.join(dist, needed))) add(needed, 'missing');
}

// The sitemap (and urls.txt) must list exactly the indexable pages.
const read = (f) => (fs.existsSync(path.join(dist, f)) ? fs.readFileSync(path.join(dist, f), 'utf8') : '');
const sitemap = read('sitemap.xml');
if (sitemap) {
  const listed = new Set([...sitemap.matchAll(/<url>\s*<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
  for (const url of indexable) if (!listed.has(url)) add(url.slice(SITE.length), 'indexable page is not in sitemap.xml');
  for (const url of listed) if (!indexable.has(url)) add('sitemap.xml', `lists ${url}, which is not a built indexable page`);
  for (const m of sitemap.matchAll(/<url>\s*<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)) {
    const d = dates.get(m[1]);
    if (d?.ld && d.ld !== m[2].slice(0, 10)) add('sitemap.xml', `lastmod ${m[2]} for ${m[1]} differs from JSON-LD dateModified ${d.ld}`);
  }
  for (const m of sitemap.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)) if (!known.has(m[1].slice(SITE.length))) add('sitemap.xml', `image ${m[1]} was not built`);
}
const urlsTxt = read('urls.txt');
if (urlsTxt) {
  const listed = new Set(urlsTxt.split('\n').filter(Boolean));
  for (const url of indexable) if (!listed.has(url)) add('urls.txt', `missing ${url}`);
  for (const url of listed) if (!indexable.has(url)) add('urls.txt', `lists ${url}, which is not a built indexable page`);
}
const robots = read('robots.txt');
if (robots && !robots.includes(`Sitemap: ${SITE}/sitemap-index.xml`)) add('robots.txt', 'no Sitemap line');

if (problems.length) {
  console.error(`\nSite check failed (${problems.length} problem${problems.length === 1 ? '' : 's'}):\n` + problems.map((p) => '  - ' + p).join('\n') + '\n');
  process.exit(1);
}
console.log(`Site check passed: ${pages.length} HTML pages, ${indexable.size} indexable and all in the sitemap.`);
