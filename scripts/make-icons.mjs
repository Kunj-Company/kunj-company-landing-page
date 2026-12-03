// One-off: renders the PNG icons in public/ from public/favicon.svg. Run `node scripts/make-icons.mjs` after changing the mark, then commit the outputs.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const pub = path.resolve('public');
const svg = fs.readFileSync(path.join(pub, 'favicon.svg'));
const PAPER = '#f4f1ea';

// Transparent corners for browser tabs and manifests.
for (const [file, size] of [['favicon-48.png', 48], ['icon-192.png', 192], ['icon-512.png', 512]]) {
  await sharp(svg, { density: Math.ceil((72 * size) / 32) }).resize(size, size).png({ compressionLevel: 9 }).toFile(path.join(pub, file));
  console.log(`wrote public/${file}`);
}

// Apple masks its own corners and fills transparency with black, so give it a full-bleed paper tile with the mark inset.
const inner = 140;
const mark = await sharp(svg, { density: Math.ceil((72 * inner) / 32) }).resize(inner, inner).png().toBuffer();
await sharp({ create: { width: 180, height: 180, channels: 4, background: PAPER } })
  .composite([{ input: mark, top: 20, left: 20 }])
  .png({ compressionLevel: 9 })
  .toFile(path.join(pub, 'apple-touch-icon.png'));
console.log('wrote public/apple-touch-icon.png');
