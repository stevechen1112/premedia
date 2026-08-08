/**
 * Compress legacy PNG/JPEG uploads to WebP and rewrite DB URLs.
 *
 * Usage (on server):
 *   node scripts/compress-legacy-uploads.js --dry-run
 *   node scripts/compress-legacy-uploads.js
 *   node scripts/compress-legacy-uploads.js --min-kb=0
 */
import { PrismaClient } from '@prisma/client';
import sharp from 'sharp';
import { readdirSync, statSync, existsSync, unlinkSync } from 'fs';
import path from 'path';

const dryRun = process.argv.includes('--dry-run');
const minKbArg = process.argv.find((a) => a.startsWith('--min-kb='));
const MIN_BYTES = minKbArg != null
  ? Math.max(0, Number(minKbArg.split('=')[1]) || 0) * 1024
  : 800 * 1024; // default: only files > 800KB
const UPLOAD_DIR = process.env.UPLOAD_DIR || path.resolve(process.cwd(), 'uploads');

const prisma = new PrismaClient();

function listHeavyImages() {
  if (!existsSync(UPLOAD_DIR)) return [];
  return readdirSync(UPLOAD_DIR)
    .filter((f) => /\.(png|jpe?g)$/i.test(f))
    .map((f) => {
      const full = path.join(UPLOAD_DIR, f);
      return { file: f, full, size: statSync(full).size };
    })
    .filter((x) => x.size >= MIN_BYTES)
    .sort((a, b) => b.size - a.size);
}

async function compressOne(item) {
  const base = item.file.replace(/\.(png|jpe?g)$/i, '');
  const webpName = `${base}.webp`;
  const webpPath = path.join(UPLOAD_DIR, webpName);
  const oldUrl = `/uploads/${item.file}`;
  const newUrl = `/uploads/${webpName}`;

  if (!dryRun) {
    await sharp(item.full)
      .rotate()
      .resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(webpPath);
  }

  const webpSize = dryRun ? null : statSync(webpPath).size;

  // Rewrite references in articles / videos / courses / solutions / settings
  const replacements = [];

  const articles = await prisma.article.findMany({
    where: {
      OR: [
        { coverImage: { contains: item.file } },
        { ogImage: { contains: item.file } },
        { content: { contains: item.file } },
      ],
    },
  });
  for (const row of articles) {
    const data = {};
    if (row.coverImage?.includes(item.file)) data.coverImage = row.coverImage.split(item.file).join(webpName);
    if (row.ogImage?.includes(item.file)) data.ogImage = row.ogImage.split(item.file).join(webpName);
    if (row.content?.includes(item.file)) data.content = row.content.split(item.file).join(webpName);
    if (Object.keys(data).length) {
      replacements.push({ model: 'article', id: row.id, fields: Object.keys(data) });
      if (!dryRun) await prisma.article.update({ where: { id: row.id }, data });
    }
  }

  const videos = await prisma.video.findMany({
    where: {
      OR: [
        { thumbnail: { contains: item.file } },
        { ogImage: { contains: item.file } },
      ],
    },
  });
  for (const row of videos) {
    const data = {};
    if (row.thumbnail?.includes(item.file)) data.thumbnail = row.thumbnail.split(item.file).join(webpName);
    if (row.ogImage?.includes(item.file)) data.ogImage = row.ogImage.split(item.file).join(webpName);
    if (Object.keys(data).length) {
      replacements.push({ model: 'video', id: row.id, fields: Object.keys(data) });
      if (!dryRun) await prisma.video.update({ where: { id: row.id }, data });
    }
  }

  const courses = await prisma.course.findMany({
    where: { OR: [{ image: { contains: item.file } }, { ogImage: { contains: item.file } }] },
  });
  for (const row of courses) {
    const data = {};
    if (row.image?.includes(item.file)) data.image = row.image.split(item.file).join(webpName);
    if (row.ogImage?.includes(item.file)) data.ogImage = row.ogImage.split(item.file).join(webpName);
    if (Object.keys(data).length) {
      replacements.push({ model: 'course', id: row.id, fields: Object.keys(data) });
      if (!dryRun) await prisma.course.update({ where: { id: row.id }, data });
    }
  }

  const solutions = await prisma.solution.findMany({
    where: { OR: [{ image: { contains: item.file } }, { ogImage: { contains: item.file } }] },
  });
  for (const row of solutions) {
    const data = {};
    if (row.image?.includes(item.file)) data.image = row.image.split(item.file).join(webpName);
    if (row.ogImage?.includes(item.file)) data.ogImage = row.ogImage.split(item.file).join(webpName);
    if (Object.keys(data).length) {
      replacements.push({ model: 'solution', id: row.id, fields: Object.keys(data) });
      if (!dryRun) await prisma.solution.update({ where: { id: row.id }, data });
    }
  }

  const settings = await prisma.siteSetting.findMany({
    where: { value: { contains: item.file } },
  });
  for (const row of settings) {
    replacements.push({ model: 'siteSetting', id: row.id, key: row.key });
    if (!dryRun) {
      await prisma.siteSetting.update({
        where: { id: row.id },
        data: { value: row.value.split(item.file).join(webpName) },
      });
    }
  }

  // Keep original as backup unless --delete-originals
  if (!dryRun && process.argv.includes('--delete-originals') && replacements.length) {
    unlinkSync(item.full);
  }

  return {
    file: item.file,
    fromMB: +(item.size / 1024 / 1024).toFixed(2),
    toMB: webpSize != null ? +(webpSize / 1024 / 1024).toFixed(2) : null,
    newUrl,
    refs: replacements.length,
  };
}

async function findReferencedFiles(fileNames) {
  const set = new Set();
  const patterns = fileNames.map((f) => ({ contains: f }));
  // chunk to avoid huge OR
  const chunk = 20;
  for (let i = 0; i < patterns.length; i += chunk) {
    const slice = patterns.slice(i, i + chunk);
    const [articles, videos, courses, solutions, settings] = await Promise.all([
      prisma.article.findMany({
        where: {
          OR: slice.flatMap((p) => [
            { coverImage: p },
            { ogImage: p },
            { content: p },
          ]),
        },
        select: { coverImage: true, ogImage: true, content: true },
      }),
      prisma.video.findMany({
        where: { OR: slice.flatMap((p) => [{ thumbnail: p }, { ogImage: p }]) },
        select: { thumbnail: true, ogImage: true },
      }),
      prisma.course.findMany({
        where: { OR: slice.flatMap((p) => [{ image: p }, { ogImage: p }]) },
        select: { image: true, ogImage: true },
      }),
      prisma.solution.findMany({
        where: { OR: slice.flatMap((p) => [{ image: p }, { ogImage: p }]) },
        select: { image: true, ogImage: true },
      }),
      prisma.siteSetting.findMany({
        where: { OR: slice.map((p) => ({ value: p })) },
        select: { value: true },
      }),
    ]);
    const blob = JSON.stringify({ articles, videos, courses, solutions, settings });
    for (const f of fileNames.slice(i, i + chunk)) {
      if (blob.includes(f)) set.add(f);
    }
  }
  return set;
}

async function main() {
  console.log(dryRun ? 'DRY RUN' : 'COMPRESSING', 'dir=', UPLOAD_DIR, 'minBytes=', MIN_BYTES);
  const items = listHeavyImages();
  console.log('heavy candidates', items.length);
  const referenced = await findReferencedFiles(items.map((i) => i.file));
  const targets = items.filter((i) => referenced.has(i.file));
  console.log('referenced heavy', targets.length);
  const results = [];
  for (const item of targets) {
    try {
      results.push(await compressOne(item));
    } catch (err) {
      results.push({ file: item.file, status: 'error', error: String(err.message || err) });
    }
  }
  console.table(results);
  const saved = results
    .filter((r) => r.toMB != null && r.fromMB != null)
    .reduce((s, r) => s + (r.fromMB - r.toMB), 0);
  console.log(`approx saved MB: ${saved.toFixed(1)}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
