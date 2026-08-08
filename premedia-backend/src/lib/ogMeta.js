import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { prisma } from './prisma.js';
import { getSiteContent, DEFAULT_SITE_CONTENT } from './siteContent.js';
import { getAboutContent } from './about.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const SITE_URL = (process.env.SITE_URL || 'https://premierbiz.com.tw').replace(/\/$/, '');
const BRAND_NAME = 'PRE MEDIA 未來序';
const OG_IMAGE_WIDTH = 1200;
const OG_IMAGE_HEIGHT = 630;

function resolveFrontendIndex() {
  if (process.env.FRONTEND_INDEX) return process.env.FRONTEND_INDEX;
  const candidates = [
    path.join(__dirname, '../../../frontend/dist/index.html'),
    path.join(__dirname, '../../frontend/dist/index.html'),
    path.join(__dirname, '../../../future-media-pulse/dist/index.html'),
  ];
  return candidates.find((p) => fs.existsSync(p)) || candidates[0];
}

const FRONTEND_INDEX = resolveFrontendIndex();

let cachedIndexHtml = null;
let cachedIndexMtime = 0;

export function toAbsoluteUrl(url) {
  if (!url) return '';
  if (/^https?:\/\//i.test(url)) return url;
  return `${SITE_URL}${url.startsWith('/') ? url : `/${url}`}`;
}

function escapeAttr(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;');
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function stripHtml(html) {
  return String(html ?? '')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function truncateText(text, max = 500) {
  const value = String(text || '').trim();
  if (value.length <= max) return value;
  return `${value.slice(0, max - 1).trim()}…`;
}

function toIso(value) {
  if (!value) return '';
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? '' : date.toISOString();
}

function buildJsonLdScript(data) {
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
}

function organizationLd() {
  return {
    '@type': 'Organization',
    name: BRAND_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/icon-512.png`,
  };
}

function websiteLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: BRAND_NAME,
    url: SITE_URL,
    inLanguage: 'zh-Hant',
    publisher: organizationLd(),
  };
}

function breadcrumbLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildOgMetaTags({
  title,
  description,
  image,
  url,
  type = 'website',
  publishedTime,
  modifiedTime,
  jsonLd = [],
}) {
  const absImage = toAbsoluteUrl(image);
  const canonical = url.startsWith('http') ? url : toAbsoluteUrl(url);
  const lines = [
    `<link rel="canonical" href="${escapeAttr(canonical)}" />`,
    `<meta name="description" content="${escapeAttr(description)}" />`,
    `<meta property="og:title" content="${escapeAttr(title)}" />`,
    `<meta property="og:description" content="${escapeAttr(description)}" />`,
    `<meta property="og:type" content="${escapeAttr(type)}" />`,
    `<meta property="og:url" content="${escapeAttr(canonical)}" />`,
    `<meta property="og:site_name" content="${escapeAttr(BRAND_NAME)}" />`,
    `<meta property="og:locale" content="zh_TW" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeAttr(title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(description)}" />`,
  ];

  if (absImage) {
    lines.push(`<meta property="og:image" content="${escapeAttr(absImage)}" />`);
    lines.push(`<meta property="og:image:width" content="${OG_IMAGE_WIDTH}" />`);
    lines.push(`<meta property="og:image:height" content="${OG_IMAGE_HEIGHT}" />`);
    lines.push(`<meta property="og:image:alt" content="${escapeAttr(title)}" />`);
    lines.push(`<meta name="twitter:image" content="${escapeAttr(absImage)}" />`);
  }

  if (publishedTime) {
    lines.push(`<meta property="article:published_time" content="${escapeAttr(publishedTime)}" />`);
  }
  if (modifiedTime) {
    lines.push(`<meta property="article:modified_time" content="${escapeAttr(modifiedTime)}" />`);
  }

  for (const schema of jsonLd) {
    if (schema) lines.push(buildJsonLdScript(schema));
  }

  return lines.join('\n    ');
}

function buildSeoFallbackHtml({ h1, description, bodyText, breadcrumbs = [] }) {
  const crumbs = breadcrumbs
    .map(
      (item, index) =>
        index === breadcrumbs.length - 1
          ? `<span>${escapeHtml(item.name)}</span>`
          : `<a href="${escapeAttr(item.url)}">${escapeHtml(item.name)}</a>`,
    )
    .join(' / ');

  return [
    '<article class="seo-fallback">',
    crumbs ? `<nav aria-label="breadcrumb">${crumbs}</nav>` : '',
    `<h1>${escapeHtml(h1)}</h1>`,
    description ? `<p>${escapeHtml(description)}</p>` : '',
    bodyText ? `<div>${escapeHtml(bodyText)}</div>` : '',
    '</article>',
  ]
    .filter(Boolean)
    .join('\n');
}

export function injectOgIntoHtml(html, { title, metaTags, fallbackHtml = '' }) {
  let result = html
    .replace(/<link\s+rel="canonical"[^>]*>\s*/gi, '')
    .replace(/<meta\s+property="og:[^"]*"[^>]*>\s*/gi, '')
    .replace(/<meta\s+property="article:[^"]*"[^>]*>\s*/gi, '')
    .replace(/<meta\s+name="twitter:[^"]*"[^>]*>\s*/gi, '')
    .replace(/<script\s+type="application\/ld\+json">[\s\S]*?<\/script>\s*/gi, '')
    .replace(/<title>[^<]*<\/title>/i, `<title>${escapeHtml(title)}</title>`)
    .replace(/<meta\s+name="description"[^>]*>\s*/i, '');

  const styleBlock = `<style>.seo-fallback{font-family:system-ui,sans-serif;max-width:48rem;margin:1.5rem auto;padding:0 1rem;line-height:1.7;color:#111}.seo-fallback nav{font-size:.875rem;color:#555;margin-bottom:1rem}.seo-fallback a{color:#e85d2c}body:has(#root:not(:empty)) .seo-fallback{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}</style>`;

  result = result.replace('</head>', `    ${metaTags}\n    ${styleBlock}\n  </head>`);

  if (fallbackHtml) {
    if (result.includes('<div id="root"></div>')) {
      result = result.replace(
        '<div id="root"></div>',
        `${fallbackHtml}\n    <div id="root"></div>`,
      );
    } else {
      result = result.replace('<body>', `<body>\n    ${fallbackHtml}`);
    }
  }

  return result;
}

function readFrontendIndex() {
  if (!fs.existsSync(FRONTEND_INDEX)) {
    throw new Error(`Frontend index not found: ${FRONTEND_INDEX}`);
  }
  const { mtimeMs } = fs.statSync(FRONTEND_INDEX);
  if (cachedIndexHtml && mtimeMs === cachedIndexMtime) return cachedIndexHtml;
  cachedIndexHtml = fs.readFileSync(FRONTEND_INDEX, 'utf8');
  cachedIndexMtime = mtimeMs;
  return cachedIndexHtml;
}

export function clearOgIndexCache() {
  cachedIndexHtml = null;
  cachedIndexMtime = 0;
}

export function renderOgPage({
  title,
  description,
  image,
  url,
  type,
  publishedTime,
  modifiedTime,
  jsonLd = [],
  h1,
  bodyText,
  breadcrumbs = [],
}) {
  const metaTags = buildOgMetaTags({
    title,
    description,
    image,
    url,
    type,
    publishedTime,
    modifiedTime,
    jsonLd,
  });
  const fallbackHtml = buildSeoFallbackHtml({
    h1: h1 || title,
    description,
    bodyText,
    breadcrumbs,
  });
  return injectOgIntoHtml(readFrontendIndex(), { title, metaTags, fallbackHtml });
}

async function getDefaultOgImage() {
  const latest = await prisma.article.findFirst({
    where: { status: 'published' },
    orderBy: { publishedAt: 'desc' },
    select: { ogImage: true, coverImage: true },
  });
  return latest?.ogImage || latest?.coverImage || '';
}

function parseDurationToIso8601(duration) {
  if (!duration) return undefined;
  const text = String(duration).trim();
  const match = text.match(/^(\d+):(\d{1,2})(?::(\d{2}))?$/);
  if (!match) return undefined;
  let hours = 0;
  let minutes = 0;
  let seconds = 0;
  if (match[3] !== undefined) {
    hours = Number(match[1]);
    minutes = Number(match[2]);
    seconds = Number(match[3]);
  } else {
    minutes = Number(match[1]);
    seconds = Number(match[2]);
  }
  return `PT${hours ? `${hours}H` : ''}${minutes ? `${minutes}M` : ''}${seconds ? `${seconds}S` : ''}`;
}

export async function renderArticleOg(slug, requestUrl) {
  const article = await prisma.article.findFirst({
    where: { slug, status: 'published' },
    include: { category: true },
  });
  if (!article) return null;

  const brand = (await getSiteContent(prisma)).brand || DEFAULT_SITE_CONTENT.brand;
  const title = article.seoTitle || article.title;
  const description = article.seoDescription || article.excerpt;
  const image = article.ogImage || article.coverImage;
  const pageTitle = `${title} | ${brand.articleTitleSuffix || brand.siteName || BRAND_NAME}`;
  const url = requestUrl || `${SITE_URL}/articles/${slug}`;
  const publishedTime = toIso(article.publishedAt);
  const modifiedTime = toIso(article.updatedAt || article.publishedAt);
  const bodyText = truncateText(stripHtml(article.content), 1200);
  const breadcrumbs = [
    { name: '首頁', url: `${SITE_URL}/` },
    { name: article.category?.name || 'AI 新動態', url: `${SITE_URL}/ai-news` },
    { name: article.title, url },
  ];

  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    image: image ? [toAbsoluteUrl(image)] : undefined,
    datePublished: publishedTime || undefined,
    dateModified: modifiedTime || undefined,
    author: {
      '@type': 'Person',
      name: article.author || BRAND_NAME,
    },
    publisher: organizationLd(),
    mainEntityOfPage: url,
    articleSection: article.category?.name || undefined,
    inLanguage: 'zh-Hant',
  };

  return renderOgPage({
    title: pageTitle,
    description,
    image,
    url,
    type: 'article',
    publishedTime,
    modifiedTime,
    jsonLd: [websiteLd(), breadcrumbLd(breadcrumbs), articleLd],
    h1: article.title,
    bodyText,
    breadcrumbs,
  });
}

export async function renderVideoOg(slug, requestUrl) {
  const video = await prisma.video.findFirst({
    where: { slug, status: 'published' },
  });
  if (!video) return null;

  const brand = (await getSiteContent(prisma)).brand || DEFAULT_SITE_CONTENT.brand;
  const title = video.seoTitle || video.title;
  const description = video.seoDescription || video.title;
  const image = video.ogImage || video.thumbnail;
  const url = requestUrl || `${SITE_URL}/videos/${slug}`;
  const publishedTime = toIso(video.publishedAt);
  const modifiedTime = toIso(video.updatedAt || video.publishedAt);
  const breadcrumbs = [
    { name: '首頁', url: `${SITE_URL}/` },
    { name: '影音專欄', url: `${SITE_URL}/videos` },
    { name: video.title, url },
  ];

  const videoLd = {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: title,
    description,
    thumbnailUrl: image ? [toAbsoluteUrl(image)] : undefined,
    uploadDate: publishedTime || undefined,
    dateModified: modifiedTime || undefined,
    duration: parseDurationToIso8601(video.duration),
    contentUrl: video.videoUrl || undefined,
    embedUrl: video.videoUrl || undefined,
    publisher: organizationLd(),
    inLanguage: 'zh-Hant',
  };

  return renderOgPage({
    title: `${title} | ${brand.siteName || BRAND_NAME}`,
    description,
    image,
    url,
    type: 'video.other',
    publishedTime,
    modifiedTime,
    jsonLd: [websiteLd(), breadcrumbLd(breadcrumbs), videoLd],
    h1: video.title,
    bodyText: description,
    breadcrumbs,
  });
}

export async function renderHomeOg(requestUrl) {
  const brand = (await getSiteContent(prisma)).brand || DEFAULT_SITE_CONTENT.brand;
  const image = await getDefaultOgImage();
  const title = brand.metaTitle || brand.siteName || BRAND_NAME;
  const description =
    brand.metaDescription || brand.footerDescription?.replace(/\n/g, ' ') || '';
  const url = requestUrl || `${SITE_URL}/`;

  return renderOgPage({
    title,
    description,
    image,
    url,
    type: 'website',
    jsonLd: [websiteLd(), { '@context': 'https://schema.org', ...organizationLd() }],
    h1: brand.siteName || BRAND_NAME,
    bodyText: description,
    breadcrumbs: [{ name: '首頁', url }],
  });
}

export async function renderStaticPageOg({
  path: pagePath,
  title,
  description,
  h1,
  breadcrumbs,
}) {
  const image = await getDefaultOgImage();
  const url = `${SITE_URL}${pagePath}`;
  const crumbs = breadcrumbs || [
    { name: '首頁', url: `${SITE_URL}/` },
    { name: h1 || title, url },
  ];

  return renderOgPage({
    title,
    description,
    image,
    url,
    type: 'website',
    jsonLd: [websiteLd(), breadcrumbLd(crumbs)],
    h1: h1 || title,
    bodyText: description,
    breadcrumbs: crumbs,
  });
}

export async function renderListPageOg(kind, requestUrl) {
  const sc = await getSiteContent(prisma);
  const brand = sc.brand || DEFAULT_SITE_CONTENT.brand;
  const about = kind === 'about' ? await getAboutContent(prisma) : null;

  const map = {
    'ai-news': {
      path: '/ai-news',
      title: `${sc.aiNewsPage?.allTitle || 'AI 新動態'} | ${brand.siteName || BRAND_NAME}`,
      description:
        sc.aiNewsPage?.metaDescription ||
        '追蹤最新 AI 產業動態、模型更新與企業應用洞察，掌握 AI Agent、LLM 與商業落地趨勢。',
      h1: sc.aiNewsPage?.allTitle || 'AI 新動態',
    },
    articles: {
      path: '/ai-news',
      title: `${sc.aiNewsPage?.allTitle || 'AI 新動態'} | ${brand.siteName || BRAND_NAME}`,
      description:
        sc.aiNewsPage?.metaDescription ||
        '追蹤最新 AI 產業動態、模型更新與企業應用洞察，掌握 AI Agent、LLM 與商業落地趨勢。',
      h1: sc.aiNewsPage?.allTitle || 'AI 新動態',
    },
    videos: {
      path: '/videos',
      title: `${sc.videosPage?.heroTitle || '影音專欄'} | ${brand.siteName || BRAND_NAME}`,
      description:
        sc.videosPage?.metaDescription ||
        'PRE MEDIA 影音專欄以短影音與專題影音，快速掌握 AI 產業動態、工具更新與企業導入重點。',
      h1: sc.videosPage?.heroTitle || '影音專欄',
    },
    courses: {
      path: '/courses',
      title: `${sc.coursesPage?.heroTitle || 'AI 課程'} | ${brand.siteName || BRAND_NAME}`,
      description: sc.coursesPage?.heroDescription || brand.metaDescription || '',
      h1: sc.coursesPage?.heroTitle || 'AI 課程',
    },
    solutions: {
      path: '/solutions',
      title: `${sc.solutionsPage?.listHeroTitle || '解決方案'} | ${brand.siteName || BRAND_NAME}`,
      description:
        sc.solutionsPage?.metaDescription ||
        '探索 PRE MEDIA 的 AI 商業解決方案，協助企業導入 AI Agent、自動化流程與可落地的數位轉型路徑。',
      h1: sc.solutionsPage?.listHeroTitle || '解決方案',
    },
    about: {
      path: '/about',
      title: `關於我們 | ${brand.siteName || BRAND_NAME}`,
      description:
        about?.heroDescription?.replace(/\n/g, ' ') ||
        brand.metaDescription ||
        '',
      h1: (about?.heroTitle || '關於我們').replace(/\n/g, ' '),
    },
  };

  const config = map[kind];
  if (!config) return null;

  return renderStaticPageOg({
    path: config.path,
    title: config.title,
    description: config.description,
    h1: config.h1,
  });
}

export async function renderCategoryOg(categorySlug, requestUrl) {
  const category = await prisma.category.findFirst({
    where: { slug: categorySlug, isActive: true },
  });
  if (!category) return null;

  const sc = await getSiteContent(prisma);
  const brand = sc.brand || DEFAULT_SITE_CONTENT.brand;
  const url = requestUrl || `${SITE_URL}/ai-news/${category.slug}`;
  const title = `${category.name} | ${brand.siteName || BRAND_NAME}`;
  const description =
    (category.description && String(category.description).trim()) ||
    `${category.name}相關 AI 產業動態與深度解析，由 PRE MEDIA 未來序持續更新。`;

  return renderStaticPageOg({
    path: `/ai-news/${category.slug}`,
    title,
    description,
    h1: category.name,
    breadcrumbs: [
      { name: '首頁', url: `${SITE_URL}/` },
      { name: 'AI 新動態', url: `${SITE_URL}/ai-news` },
      { name: category.name, url },
    ],
  });
}

export async function renderSolutionOg(slug, requestUrl) {
  const solution = await prisma.solution.findFirst({
    where: { slug, status: 'published' },
  });
  if (!solution) return null;

  const brand = (await getSiteContent(prisma)).brand || DEFAULT_SITE_CONTENT.brand;
  const title = solution.seoTitle || solution.title;
  const description = solution.seoDescription || solution.description || '';
  const image = solution.ogImage || solution.image;
  const url = requestUrl || `${SITE_URL}/solutions/${slug}`;

  return renderOgPage({
    title: `${title} | ${brand.siteName || BRAND_NAME}`,
    description,
    image,
    url,
    type: 'website',
    jsonLd: [
      websiteLd(),
      breadcrumbLd([
        { name: '首頁', url: `${SITE_URL}/` },
        { name: '解決方案', url: `${SITE_URL}/solutions` },
        { name: solution.title, url },
      ]),
    ],
    h1: solution.title,
    bodyText: truncateText(stripHtml(description), 800),
    breadcrumbs: [
      { name: '首頁', url: `${SITE_URL}/` },
      { name: '解決方案', url: `${SITE_URL}/solutions` },
      { name: solution.title, url },
    ],
  });
}
