import fs from 'node:fs';
import path from 'node:path';
import satori from 'satori';
import sharp from 'sharp';
import { site } from '@/data/site';

const PAPER = '#f4f1ea';
const PAPER_2 = '#ebe6db';
const INK = '#1b1a17';
const INK_2 = '#4a463f';
const ACCENT = '#d9652f';

/** Satori reads woff/ttf, not woff2, so use the static @fontsource files. */
const font = (pkg: string, file: string) => fs.readFileSync(path.join(process.cwd(), 'node_modules/@fontsource', pkg, 'files', file));
let fonts: { name: string; data: Buffer; weight: number; style: 'normal' }[] | undefined;

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, children?: unknown, extra: Record<string, unknown> = {}): Node => ({
  type,
  props: { style, children, ...extra },
});

/** The Kunj Company mark: rounded ink square, paper pebble, persimmon seed (see Logo.astro). */
const mark = (size: number) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 32 32"><rect width="32" height="32" rx="10" fill="${INK}"/><circle cx="13" cy="18" r="6.5" fill="${PAPER}"/><circle cx="22.5" cy="10.5" r="3" fill="${ACCENT}"/></svg>`;
  return { type: 'img', props: { src: `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`, width: size, height: size } };
};

export interface OgInput {
  title: string;
  kicker: string;
  /** Product colour: drawn as a soft circle bleeding off the right edge. */
  color?: string;
}

export async function ogImage(o: OgInput): Promise<Buffer> {
  fonts ??= [
    { name: 'Display', data: font('fraunces', 'fraunces-latin-500-normal.woff'), weight: 500, style: 'normal' },
    { name: 'Display', data: font('fraunces', 'fraunces-latin-600-normal.woff'), weight: 600, style: 'normal' },
    { name: 'Text', data: font('hanken-grotesk', 'hanken-grotesk-latin-500-normal.woff'), weight: 500, style: 'normal' },
    { name: 'Text', data: font('hanken-grotesk', 'hanken-grotesk-latin-600-normal.woff'), weight: 600, style: 'normal' },
  ];
  // Keep initials together ("Abhiram N J") and avoid a lonely short last word.
  const title = o.title.replace(/\b(\p{Lu}) (?=\p{Lu}\b)/gu, '$1\u00a0').replace(/ (\S{1,5})$/, '\u00a0$1');
  const len = title.length;
  const size = len > 60 ? 56 : len > 44 ? 64 : len > 28 ? 76 : 92;
  const width = o.color ? 740 : 860;

  const decor: Node[] = o.color
    ? [
        h('div', { position: 'absolute', right: -260, top: 15, width: 600, height: 600, borderRadius: 600, background: o.color, opacity: 0.16, display: 'flex' }),
        h('div', { position: 'absolute', right: -140, top: 135, width: 360, height: 360, borderRadius: 360, background: o.color, opacity: 0.9, display: 'flex' }),
      ]
    : [h('div', { position: 'absolute', right: -240, bottom: -300, width: 560, height: 560, borderRadius: 560, background: PAPER_2, display: 'flex' })];

  const tree = h('div', { width: 1200, height: 630, display: 'flex', background: PAPER, color: INK, fontFamily: 'Text', position: 'relative', overflow: 'hidden' }, [
    ...decor,
    h('div', { display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '64px 72px', width: 1200, height: 630, boxSizing: 'border-box' }, [
      h('div', { display: 'flex', alignItems: 'center', gap: 18 }, [
        mark(56),
        h('div', { fontFamily: 'Display', fontWeight: 600, fontSize: 36, letterSpacing: -0.8 }, site.name),
      ]),
      h('div', { display: 'flex', flexDirection: 'column', gap: 24, maxWidth: width }, [
        h('div', { display: o.kicker ? 'flex' : 'none', alignItems: 'center', gap: 14, fontSize: 24, fontWeight: 600, letterSpacing: 2.4, textTransform: 'uppercase', color: INK_2 }, [
          h('div', { width: 14, height: 14, borderRadius: 14, background: o.color ?? ACCENT }),
          o.kicker,
        ]),
        h('div', { fontFamily: 'Display', fontWeight: 500, fontSize: size, lineHeight: 1.06, letterSpacing: -size * 0.025 }, title),
      ]),
      h('div', { display: 'flex', alignItems: 'center', gap: 14, fontSize: 24, fontWeight: 500, color: INK_2 }, [
        h('div', { width: 40, height: 3, background: ACCENT, borderRadius: 3 }),
        `${site.url.replace('https://', '')} · ${site.tagline}`,
      ]),
    ]),
  ]);
  const svg = await satori(tree as never, { width: 1200, height: 630, fonts });
  return sharp(Buffer.from(svg)).png({ compressionLevel: 9, palette: true, quality: 90 }).toBuffer();
}
