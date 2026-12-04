import fs from 'node:fs';
import path from 'node:path';
import satori from 'satori';
import sharp from 'sharp';
import { site } from '@/data/site';

const PAPER = '#fafaf7';
const INK = '#141413';
const INK_2 = '#4b4a46';
const LINE = '#e5e3dc';
const ACCENT = '#d9652f';

/** Satori reads woff/ttf, not woff2, so use the static @fontsource files. */
const font = (pkg: string, file: string) => fs.readFileSync(path.join(process.cwd(), 'node_modules/@fontsource', pkg, 'files', file));
let fonts: { name: string; data: Buffer; weight: number; style: 'normal' }[] | undefined;

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, children?: unknown, extra: Record<string, unknown> = {}): Node => ({
  type,
  props: { style, children, ...extra },
});

/** A product icon from public/, as a data URL Satori can draw. */
const iconData = (src: string) => {
  const file = path.join(process.cwd(), 'public', src);
  if (!fs.existsSync(file)) return undefined;
  const mime = src.endsWith('.svg') ? 'image/svg+xml' : 'image/png';
  return `data:${mime};base64,${fs.readFileSync(file).toString('base64')}`;
};

export interface OgInput {
  title: string;
  kicker: string;
  color?: string;
  /** Product icon path in public/, shown top-right on product pages. */
  icon?: string;
}

export async function ogImage(o: OgInput): Promise<Buffer> {
  fonts ??= [
    { name: 'Display', data: font('hanken-grotesk', 'hanken-grotesk-latin-600-normal.woff'), weight: 600, style: 'normal' },
    { name: 'Text', data: font('hanken-grotesk', 'hanken-grotesk-latin-500-normal.woff'), weight: 500, style: 'normal' },
    { name: 'Text', data: font('hanken-grotesk', 'hanken-grotesk-latin-600-normal.woff'), weight: 600, style: 'normal' },
  ];
  // Keep initials together ("Abhiram N J") and avoid a lonely short last word.
  const title = o.title.replace(/\b(\p{Lu}) (?=\p{Lu}\b)/gu, '$1\u00a0').replace(/ (\S{1,5})$/, '\u00a0$1');
  const len = title.length;
  const size = len > 60 ? 56 : len > 44 ? 64 : len > 28 ? 76 : 92;
  const width = o.icon ? 800 : 900;

  const icon = o.icon ? iconData(o.icon) : undefined;
  const decor: Node[] = icon
    ? [{ type: 'img', props: { src: icon, width: 200, height: 200, style: { position: 'absolute', right: 72, top: 64, borderRadius: 46, border: `2px solid ${LINE}` } } }]
    : [];

  const tree = h('div', { width: 1200, height: 630, display: 'flex', background: PAPER, color: INK, fontFamily: 'Text', position: 'relative', overflow: 'hidden' }, [
    ...decor,
    h('div', { display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '64px 72px', width: 1200, height: 630, boxSizing: 'border-box' }, [
      h('div', { display: 'flex', fontFamily: 'Display', fontWeight: 600, fontSize: 34, letterSpacing: -1.2 }, site.name),
      h('div', { display: 'flex', flexDirection: 'column', gap: 24, maxWidth: width }, [
        h('div', { display: o.kicker ? 'flex' : 'none', alignItems: 'center', gap: 14, fontSize: 24, fontWeight: 600, letterSpacing: 2.4, textTransform: 'uppercase', color: INK_2 }, [
          o.kicker,
        ]),
        h('div', { fontFamily: 'Display', fontWeight: 600, fontSize: size, lineHeight: 1.04, letterSpacing: -size * 0.04 }, title),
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
