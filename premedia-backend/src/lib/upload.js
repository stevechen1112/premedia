import fs from 'fs';
import path from 'path';
import { pipeline } from 'stream/promises';
import { Readable } from 'stream';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const UPLOAD_DIR = path.join(__dirname, '../../uploads');

const ALLOWED_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif']);
const MAX_CONTENT_WIDTH = 1600;
const OG_WIDTH = 1200;
const OG_HEIGHT = 630;

export function ensureUploadDir() {
  if (!fs.existsSync(UPLOAD_DIR)) {
    fs.mkdirSync(UPLOAD_DIR, { recursive: true });
  }
}

async function readFileBuffer(file) {
  const chunks = [];
  for await (const chunk of file.file) {
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}

export async function saveUpload(file) {
  if (!file) throw new Error('No file uploaded');

  const mime = file.mimetype;
  if (!ALLOWED_TYPES.has(mime)) {
    throw new Error('Only JPEG, PNG, WebP, and GIF images are allowed');
  }

  ensureUploadDir();

  const buffer = await readFileBuffer(file);
  const id = `${Date.now()}-${crypto.randomBytes(8).toString('hex')}`;

  // Animated GIF: keep original to avoid breaking animation
  if (mime === 'image/gif') {
    const filename = `${id}.gif`;
    const filepath = path.join(UPLOAD_DIR, filename);
    await pipeline(Readable.from(buffer), fs.createWriteStream(filepath));
    return { url: `/uploads/${filename}`, filename, ogUrl: `/uploads/${filename}` };
  }

  const webpName = `${id}.webp`;
  const ogName = `${id}-og.webp`;
  const webpPath = path.join(UPLOAD_DIR, webpName);
  const ogPath = path.join(UPLOAD_DIR, ogName);

  await sharp(buffer)
    .rotate()
    .resize({ width: MAX_CONTENT_WIDTH, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(webpPath);

  await sharp(buffer)
    .rotate()
    .resize({
      width: OG_WIDTH,
      height: OG_HEIGHT,
      fit: 'cover',
      position: 'attention',
    })
    .webp({ quality: 80 })
    .toFile(ogPath);

  return {
    url: `/uploads/${webpName}`,
    filename: webpName,
    ogUrl: `/uploads/${ogName}`,
  };
}
