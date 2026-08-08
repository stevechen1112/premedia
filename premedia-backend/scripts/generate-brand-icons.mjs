/**
 * Generate favicon / PWA icons from public/favicon.svg
 * Run from future-media-pulse root (needs sharp from sibling backend):
 *   node ../premedia-backend/node_modules/sharp ... 
 * Or on server after deploy from backend:
 *   node scripts/generate-brand-icons.mjs
 */
import sharp from 'sharp';
import { readFileSync, writeFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
// Prefer frontend public; allow override
const publicDir = process.env.ICON_PUBLIC_DIR
  || resolve(__dirname, '../../future-media-pulse/public');
const svgPath = resolve(publicDir, 'favicon.svg');
const svg = readFileSync(svgPath);

async function writePng(size, name) {
  const out = resolve(publicDir, name);
  await sharp(svg).resize(size, size).png().toFile(out);
  console.log('wrote', name, size);
}

await writePng(32, 'favicon-32.png');
await writePng(180, 'apple-touch-icon.png');
await writePng(192, 'icon-192.png');
await writePng(512, 'icon-512.png');

// Minimal ICO: embed 32x32 PNG (works in modern browsers)
const png32 = readFileSync(resolve(publicDir, 'favicon-32.png'));
function createIco(pngBuffer) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2); // ICO
  header.writeUInt16LE(1, 4); // 1 image
  const entry = Buffer.alloc(16);
  entry[0] = 32; // width
  entry[1] = 32; // height
  entry[2] = 0;
  entry[3] = 0;
  entry.writeUInt16LE(1, 4); // planes
  entry.writeUInt16LE(32, 6); // bit count
  entry.writeUInt32LE(pngBuffer.length, 8);
  entry.writeUInt32LE(22, 12); // offset = 6+16
  return Buffer.concat([header, entry, pngBuffer]);
}
writeFileSync(resolve(publicDir, 'favicon.ico'), createIco(png32));
console.log('wrote favicon.ico');
