import fs from 'fs';
import path from 'path';
import { pipeline } from 'stream/promises';
import crypto from 'crypto';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const UPLOAD_DIR = path.join(__dirname, '../../uploads');

const ALLOWED_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif']);
const EXT_BY_TYPE = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/gif': '.gif',
};

export function ensureUploadDir() {
  if (!fs.existsSync(UPLOAD_DIR)) {
    fs.mkdirSync(UPLOAD_DIR, { recursive: true });
  }
}

export async function saveUpload(file) {
  if (!file) throw new Error('No file uploaded');

  const mime = file.mimetype;
  if (!ALLOWED_TYPES.has(mime)) {
    throw new Error('Only JPEG, PNG, WebP, and GIF images are allowed');
  }

  ensureUploadDir();

  const ext = EXT_BY_TYPE[mime] || path.extname(file.filename) || '.bin';
  const filename = `${Date.now()}-${crypto.randomBytes(8).toString('hex')}${ext}`;
  const filepath = path.join(UPLOAD_DIR, filename);

  await pipeline(file.file, fs.createWriteStream(filepath));

  return { url: `/uploads/${filename}`, filename };
}
