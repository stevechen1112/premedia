import { prisma } from '../lib/prisma.js';

const SITE_URL = (process.env.SITE_URL || 'https://premierbiz.com.tw').replace(/\/$/, '');

const STATIC_PAGES = [
  { path: '/', changefreq: 'daily', priority: '1.0' },
  { path: '/ai-news', changefreq: 'daily', priority: '0.9' },
  { path: '/videos', changefreq: 'daily', priority: '0.8' },
  { path: '/courses', changefreq: 'weekly', priority: '0.7' },
  { path: '/solutions', changefreq: 'weekly', priority: '0.7' },
  { path: '/about', changefreq: 'monthly', priority: '0.6' },
];

function xmlEscape(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function toIsoDate(value) {
  if (!value) return new Date().toISOString();
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? new Date().toISOString() : date.toISOString();
}

export async function seoRoutes(fastify) {
  fastify.get('/robots.txt', async (_request, reply) => {
    // Do not blanket-disallow /api/: Googlebot JS rendering must fetch
    // public content APIs (/api/v1/articles, /videos, …). Blocking them
    // makes the SPA render a 404 + noindex and rejects indexing.
    const body = [
      'User-agent: *',
      'Allow: /',
      'Disallow: /admin',
      'Disallow: /admin/',
      'Disallow: /api/v1/admin',
      'Disallow: /api/v1/admin/',
      'Disallow: /api/v1/auth',
      'Disallow: /api/v1/auth/',
      'Disallow: /login',
      'Disallow: /register',
      '',
      `Sitemap: ${SITE_URL}/sitemap.xml`,
      '',
    ].join('\n');

    return reply
      .type('text/plain; charset=utf-8')
      .header('Cache-Control', 'public, max-age=3600')
      .send(body);
  });

  fastify.get('/sitemap.xml', async (_request, reply) => {
    const [articles, videos, courses, solutions, categories] = await Promise.all([
      prisma.article.findMany({
        where: { status: 'published' },
        select: { slug: true, updatedAt: true, publishedAt: true },
        orderBy: { publishedAt: 'desc' },
      }),
      prisma.video.findMany({
        where: { status: 'published' },
        select: { slug: true, updatedAt: true, publishedAt: true },
        orderBy: { publishedAt: 'desc' },
      }),
      prisma.course.findMany({
        where: { status: 'published' },
        select: { slug: true, updatedAt: true, publishedAt: true },
      }),
      prisma.solution.findMany({
        where: { status: 'published' },
        select: { slug: true, updatedAt: true, publishedAt: true },
      }),
      prisma.category.findMany({
        where: { isActive: true },
        select: { slug: true, updatedAt: true },
      }),
    ]);

    const urls = [];

    for (const page of STATIC_PAGES) {
      urls.push({
        loc: `${SITE_URL}${page.path === '/' ? '/' : page.path}`,
        lastmod: toIsoDate(new Date()),
        changefreq: page.changefreq,
        priority: page.priority,
      });
    }

    for (const category of categories) {
      urls.push({
        loc: `${SITE_URL}/ai-news/${category.slug}`,
        lastmod: toIsoDate(category.updatedAt),
        changefreq: 'weekly',
        priority: '0.7',
      });
    }

    for (const article of articles) {
      urls.push({
        loc: `${SITE_URL}/articles/${article.slug}`,
        lastmod: toIsoDate(article.updatedAt || article.publishedAt),
        changefreq: 'weekly',
        priority: '0.8',
      });
    }

    for (const video of videos) {
      urls.push({
        loc: `${SITE_URL}/videos/${video.slug}`,
        lastmod: toIsoDate(video.updatedAt || video.publishedAt),
        changefreq: 'weekly',
        priority: '0.7',
      });
    }

    for (const course of courses) {
      urls.push({
        loc: `${SITE_URL}/courses`,
        lastmod: toIsoDate(course.updatedAt || course.publishedAt),
        changefreq: 'weekly',
        priority: '0.6',
      });
    }

    for (const solution of solutions) {
      urls.push({
        loc: `${SITE_URL}/solutions/${solution.slug}`,
        lastmod: toIsoDate(solution.updatedAt || solution.publishedAt),
        changefreq: 'weekly',
        priority: '0.6',
      });
    }

    // Deduplicate loc (courses list may repeat)
    const seen = new Set();
    const uniqueUrls = urls.filter((item) => {
      if (seen.has(item.loc)) return false;
      seen.add(item.loc);
      return true;
    });

    const xml = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...uniqueUrls.map(
        (item) =>
          [
            '  <url>',
            `    <loc>${xmlEscape(item.loc)}</loc>`,
            `    <lastmod>${xmlEscape(item.lastmod)}</lastmod>`,
            `    <changefreq>${item.changefreq}</changefreq>`,
            `    <priority>${item.priority}</priority>`,
            '  </url>',
          ].join('\n'),
      ),
      '</urlset>',
      '',
    ].join('\n');

    return reply
      .type('application/xml; charset=utf-8')
      .header('Cache-Control', 'public, max-age=1800')
      .send(xml);
  });

  fastify.get('/rss.xml', async (_request, reply) => {
    const brand = 'PRE MEDIA 未來序';
    const articles = await prisma.article.findMany({
      where: { status: 'published' },
      include: { category: true },
      orderBy: { publishedAt: 'desc' },
      take: 30,
    });

    const items = articles
      .map((article) => {
        const link = `${SITE_URL}/articles/${article.slug}`;
        const pubDate = article.publishedAt
          ? new Date(article.publishedAt).toUTCString()
          : new Date().toUTCString();
        return [
          '    <item>',
          `      <title>${xmlEscape(article.title)}</title>`,
          `      <link>${xmlEscape(link)}</link>`,
          `      <guid isPermaLink="true">${xmlEscape(link)}</guid>`,
          `      <pubDate>${xmlEscape(pubDate)}</pubDate>`,
          `      <description>${xmlEscape(article.seoDescription || article.excerpt || '')}</description>`,
          article.category?.name
            ? `      <category>${xmlEscape(article.category.name)}</category>`
            : '',
          '    </item>',
        ]
          .filter(Boolean)
          .join('\n');
      })
      .join('\n');

    const xml = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<rss version="2.0">',
      '  <channel>',
      `    <title>${xmlEscape(brand)}</title>`,
      `    <link>${xmlEscape(SITE_URL)}</link>`,
      `    <description>${xmlEscape('AI 商業應用、產業洞察與企業導入內容')}</description>`,
      `    <language>zh-TW</language>`,
      `    <lastBuildDate>${xmlEscape(new Date().toUTCString())}</lastBuildDate>`,
      items,
      '  </channel>',
      '</rss>',
      '',
    ].join('\n');

    return reply
      .type('application/rss+xml; charset=utf-8')
      .header('Cache-Control', 'public, max-age=1800')
      .send(xml);
  });
}
