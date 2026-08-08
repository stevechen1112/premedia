/**
 * Apply ARTICLE / VIDEO / CATEGORY slug redirects to the database.
 * Safe to re-run: skips rows already on the target slug.
 *
 * Usage (on server with DATABASE_URL):
 *   node scripts/migrate-slugs-lowercase.js
 *   node scripts/migrate-slugs-lowercase.js --dry-run
 */
import { PrismaClient } from '@prisma/client';
import {
  ARTICLE_SLUG_REDIRECTS,
  CATEGORY_SLUG_REDIRECTS,
  VIDEO_SLUG_REDIRECTS,
} from '../src/lib/slugRedirects.js';

const dryRun = process.argv.includes('--dry-run');
const prisma = new PrismaClient();

async function migrateTable(model, redirects, label) {
  const results = [];
  for (const [from, to] of Object.entries(redirects)) {
    const row = await model.findFirst({ where: { slug: from } });
    if (!row) {
      const already = await model.findFirst({ where: { slug: to } });
      results.push({
        from,
        to,
        status: already ? 'already_migrated' : 'missing',
      });
      continue;
    }

    const clash = await model.findFirst({ where: { slug: to } });
    if (clash && clash.id !== row.id) {
      results.push({ from, to, status: 'conflict', clashId: clash.id });
      continue;
    }

    if (dryRun) {
      results.push({ from, to, status: 'would_update', id: row.id });
      continue;
    }

    await model.update({ where: { id: row.id }, data: { slug: to } });
    results.push({ from, to, status: 'updated', id: row.id });
  }
  console.log(`\n=== ${label} ===`);
  console.table(results);
  return results;
}

async function rewriteInternalLinks() {
  const replacements = [
    ...Object.entries(ARTICLE_SLUG_REDIRECTS).map(([from, to]) => [
      `/articles/${from}`,
      `/articles/${to}`,
    ]),
    ...Object.entries(VIDEO_SLUG_REDIRECTS).map(([from, to]) => [
      `/videos/${from}`,
      `/videos/${to}`,
    ]),
    ...Object.entries(CATEGORY_SLUG_REDIRECTS).map(([from, to]) => [
      `/ai-news/${from}`,
      `/ai-news/${to}`,
    ]),
  ];

  const articles = await prisma.article.findMany({ select: { id: true, content: true } });
  let updated = 0;
  for (const article of articles) {
    let next = article.content || '';
    let changed = false;
    for (const [from, to] of replacements) {
      if (next.includes(from)) {
        next = next.split(from).join(to);
        changed = true;
      }
    }
    // Catch residual vedio typos in relative/internal links
    if (/\/videos\/[^"'>\s]*vedio/i.test(next) || /\/articles\/[^"'>\s]*[A-Z]/.test(next)) {
      const rewritten = next
        .replace(/(\/videos\/[^"'>\s]*)/gi, (m) => m.toLowerCase().replace(/vedio/g, 'video'))
        .replace(/(\/articles\/[^"'>\s]*)/g, (m) => m.toLowerCase().replace(/vedio/g, 'video'));
      if (rewritten !== next) {
        next = rewritten;
        changed = true;
      }
    }
    if (!changed) continue;
    if (dryRun) {
      updated += 1;
      continue;
    }
    await prisma.article.update({ where: { id: article.id }, data: { content: next } });
    updated += 1;
  }
  console.log(`\n=== Content link rewrite ===\narticles touched: ${updated}${dryRun ? ' (dry-run)' : ''}`);
}

/** Sweep any remaining non-canonical slugs not listed in the static maps. */
async function sweepCanonical(model, label) {
  const rows = await model.findMany({ select: { id: true, slug: true } });
  const results = [];
  for (const row of rows) {
    const next = String(row.slug ?? '')
      .trim()
      .toLowerCase()
      .replace(/vedio/g, 'video');
    if (!next || next === row.slug) continue;

    const clash = await model.findFirst({ where: { slug: next } });
    if (clash && clash.id !== row.id) {
      results.push({ from: row.slug, to: next, status: 'conflict', clashId: clash.id });
      continue;
    }

    if (dryRun) {
      results.push({ from: row.slug, to: next, status: 'would_update', id: row.id });
      continue;
    }

    await model.update({ where: { id: row.id }, data: { slug: next } });
    results.push({ from: row.slug, to: next, status: 'updated', id: row.id });
  }
  console.log(`\n=== ${label} sweep (canonical) ===`);
  if (results.length === 0) console.log('(none)');
  else console.table(results);
  return results;
}

async function main() {
  console.log(dryRun ? 'DRY RUN — no writes' : 'APPLYING slug migrations');
  await migrateTable(prisma.article, ARTICLE_SLUG_REDIRECTS, 'Article');
  await migrateTable(prisma.video, VIDEO_SLUG_REDIRECTS, 'Video');
  await migrateTable(prisma.category, CATEGORY_SLUG_REDIRECTS, 'Category');
  await sweepCanonical(prisma.article, 'Article');
  await sweepCanonical(prisma.video, 'Video');
  await sweepCanonical(prisma.category, 'Category');
  await rewriteInternalLinks();
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
