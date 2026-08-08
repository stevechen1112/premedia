/**
 * Unify brand strings to「PRE MEDIA 未來序」/「PRE MEDIA …」
 *
 * Usage (on server):
 *   node scripts/unify-brand-strings.js --dry-run
 *   node scripts/unify-brand-strings.js
 */
import { PrismaClient } from '@prisma/client';

const dryRun = process.argv.includes('--dry-run');
const prisma = new PrismaClient();

function unify(text) {
  if (!text) return text;
  let t = text;
  // Longer / more specific first
  t = t.replace(/PreMedia未來序/g, 'PRE MEDIA 未來序');
  t = t.replace(/PreMedia 未來序/g, 'PRE MEDIA 未來序');
  t = t.replace(/PREMEDIA 未來序/g, 'PRE MEDIA 未來序');
  t = t.replace(/PREMEDIA編輯部/g, 'PRE MEDIA 編輯部');
  t = t.replace(/PREMEDIA 編輯部/g, 'PRE MEDIA 編輯部');
  t = t.replace(/與 PreMedia 團隊/g, '與 PRE MEDIA 團隊');
  t = t.replace(/PreMedia/g, 'PRE MEDIA');
  // Bare PREMEDIA only when used as brand word (not inside already fixed PRE MEDIA)
  t = t.replace(/(?<![A-Z])PREMEDIA(?![A-Z])/g, 'PRE MEDIA');
  return t;
}

async function main() {
  console.log(dryRun ? 'DRY RUN' : 'APPLYING brand unify');
  const results = [];

  const articles = await prisma.article.findMany();
  for (const row of articles) {
    const data = {};
    for (const key of ['author', 'title', 'excerpt', 'content', 'seoTitle', 'seoDescription']) {
      const next = unify(row[key]);
      if (next !== row[key]) data[key] = next;
    }
    if (!Object.keys(data).length) continue;
    results.push({ model: 'article', id: row.id, slug: row.slug, fields: Object.keys(data) });
    if (!dryRun) await prisma.article.update({ where: { id: row.id }, data });
  }

  const settings = await prisma.siteSetting.findMany();
  for (const row of settings) {
    let next = unify(row.value);
    // Extra pass for nested JSON brand keys that keep logo mark as PREMEDIA
    if (row.key === 'siteContent') {
      try {
        const parsed = JSON.parse(next);
        if (parsed?.brand) {
          parsed.brand.logoPrimary = 'PREMEDIA'; // keep wordmark split PRE|MEDIA
          parsed.brand.siteName = 'PRE MEDIA 未來序';
          parsed.brand.articleTitleSuffix = 'PRE MEDIA 未來序';
          if (parsed.brand.metaTitle) parsed.brand.metaTitle = unify(parsed.brand.metaTitle);
          if (parsed.brand.metaDescription) parsed.brand.metaDescription = unify(parsed.brand.metaDescription);
          if (parsed.brand.footerDescription) parsed.brand.footerDescription = unify(parsed.brand.footerDescription);
        }
        next = JSON.stringify(parsed);
      } catch {
        /* keep unified string */
      }
    }
    if (next === row.value) continue;
    results.push({ model: 'siteSetting', key: row.key });
    if (!dryRun) await prisma.siteSetting.update({ where: { id: row.id }, data: { value: next } });
  }

  console.table(results);
  console.log('touched', results.length);
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(async () => prisma.$disconnect());
