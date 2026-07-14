/**
 * Apply ARTICLE_SLUG_REDIRECTS / VIDEO_SLUG_REDIRECTS to the database.
 * Safe to re-run: skips rows already on the target slug.
 *
 * Usage (on server with DATABASE_URL):
 *   node scripts/migrate-slugs-lowercase.js
 *   node scripts/migrate-slugs-lowercase.js --dry-run
 */
import { PrismaClient } from '@prisma/client';
import { ARTICLE_SLUG_REDIRECTS, VIDEO_SLUG_REDIRECTS } from '../src/lib/slugRedirects.js';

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

async function main() {
  console.log(dryRun ? 'DRY RUN — no writes' : 'APPLYING slug migrations');
  await migrateTable(prisma.article, ARTICLE_SLUG_REDIRECTS, 'Article');
  await migrateTable(prisma.video, VIDEO_SLUG_REDIRECTS, 'Video');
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
