// Writes a Markdown copy of every indexable page (dist/<path>/index.md) from its built <main>.
// Agents and answer engines can read these; vercel.json serves them noindex so they never compete in search.
// Runs in `npm run build` after astro build and before the site check.
import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const SITE = 'https://www.kunj.company';

const decode = (s) =>
  s.replace(/&nbsp;/g, ' ').replace(/&#39;|&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&amp;/g, '&');
const absUrl = (href) => (href.startsWith('/') ? SITE + href : href);
const inline = (s) => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

function toMarkdown(html) {
  let s = html
    .replace(/<(script|style|svg|template|form|button)\b[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<nav\b[^>]*aria-label="Breadcrumb"[\s\S]*?<\/nav>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ');
  // Inline elements first.
  s = s.replace(/<img\b[^>]*?alt="([^"]*)"[^>]*?src="([^"]*)"[^>]*>/gi, (_, alt, src) => (alt ? `![${alt}](${absUrl(src)})` : ''));
  s = s.replace(/<img\b[^>]*?src="([^"]*)"[^>]*?alt="([^"]*)"[^>]*>/gi, (_, src, alt) => (alt ? `![${alt}](${absUrl(src)})` : ''));
  s = s.replace(/<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, (_, href, text) => {
    const t = inline(text);
    return t ? `[${t}](${absUrl(href)})` : '';
  });
  s = s.replace(/<(strong|b)\b[^>]*>([\s\S]*?)<\/\1>/gi, (_, __, t) => `**${inline(t)}**`);
  s = s.replace(/<(em|i)\b[^>]*>([\s\S]*?)<\/\1>/gi, (_, __, t) => `*${inline(t)}*`);
  s = s.replace(/<code\b[^>]*>([\s\S]*?)<\/code>/gi, (_, t) => '`' + inline(t) + '`');
  // Tables: one "label: value" line per row.
  s = s.replace(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi, (_, row) => {
    const cells = [...row.matchAll(/<t[hd]\b[^>]*>([\s\S]*?)<\/t[hd]>/gi)].map((m) => inline(m[1]));
    return cells.length ? `\n| ${cells.join(' | ')} |\n` : '';
  });
  // Blocks.
  s = s.replace(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi, (_, n, t) => `\n\n${'#'.repeat(+n)} ${inline(t)}\n\n`);
  s = s.replace(/<summary\b[^>]*>([\s\S]*?)<\/summary>/gi, (_, t) => `\n\n### ${inline(t)}\n\n`);
  s = s.replace(/<li\b[^>]*>([\s\S]*?)<\/li>/gi, (_, t) => `\n- ${inline(t)}`);
  s = s.replace(/<blockquote\b[^>]*>([\s\S]*?)<\/blockquote>/gi, (_, t) => `\n\n> ${inline(t)}\n\n`);
  s = s.replace(/<\/?(p|div|section|article|header|footer|figure|figcaption|ul|ol|table|tbody|thead|details|aside|main|br)\b[^>]*>/gi, '\n\n');
  s = s.replace(/<[^>]+>/g, '');
  s = decode(s)
    .split('\n')
    .map((l) => l.replace(/[ \t]+/g, ' ').trim())
    .join('\n')
    .replace(/\|\n{2,}(?=\|)/g, '|\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  return s;
}

let count = 0;
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full);
    else if (e.name === 'index.html') {
      const html = fs.readFileSync(full, 'utf8');
      if (!/type="text\/markdown"/.test(html) || /name="robots" content="noindex/.test(html)) continue;
      const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? '';
      const url = SITE + '/' + path.relative(dist, path.dirname(full)).split(path.sep).filter(Boolean).map((x) => x + '/').join('');
      const updated = html.match(/property="article:modified_time" content="([^"]+)"/)?.[1] ?? html.match(/"dateModified":"([^"]+)"/)?.[1] ?? '';
      const head = `> Markdown copy of ${url}${updated ? ` · updated ${updated.slice(0, 10)}` : ''} · Kunj Company\n\n`;
      fs.writeFileSync(path.join(path.dirname(full), 'index.md'), head + toMarkdown(main) + '\n');
      count++;
    }
  }
})(dist);
console.log(`Markdown copies written: ${count}`);
