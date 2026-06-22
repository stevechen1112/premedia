import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { prisma } from './prisma.js';
import { getSiteContent, DEFAULT_SITE_CONTENT } from './siteContent.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITE_URL = (process.env.SITE_URL || 'https://premierbiz.com.tw').replace(/\/$/, '');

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

export function buildOgMetaTags({ title, description, image, url, type = 'website' }) {
  const absImage = toAbsoluteUrl(image);
  const lines = [
    `<meta name="description" content="${escapeAttr(description)}" />`,
    `<meta property="og:title" content="${escapeAttr(title)}" />`,
    `<meta property="og:description" content="${escapeAttr(description)}" />`,
    `<meta property="og:type" content="${escapeAttr(type)}" />`,
    `<meta property="og:url" content="${escapeAttr(url)}" />`,
    `<meta property="og:site_name" content="${escapeAttr('PRE MEDIA 未來序')}" />`,
    `<meta property="og:locale" content="zh_TW" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeAttr(title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(description)}" />`,
  ];
  if (absImage) {
    lines.push(`<meta property="og:image" content="${escapeAttr(absImage)}" />`);
    lines.push(`<meta name="twitter:image" content="${escapeAttr(absImage)}" />`);
  }
  return lines.join('\n    ');
}

export function injectOgIntoHtml(html, { title, description, metaTags }) {
  let result = html
    .replace(/<meta\s+property="og:[^"]*"[^>]*>\s*/gi, '')
    .replace(/<meta\s+name="twitter:[^"]*"[^>]*>\s*/gi, '')
    .replace(/<title>[^<]*<\/title>/i, `<title>${escapeHtml(title)}</title>`)
    .replace(/<meta\s+name="description"[^>]*>\s*/i, '');

  return result.replace('</head>', `    ${metaTags}\n  </head>`);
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

export function renderOgPage({ title, description, image, url, type }) {
  const metaTags = buildOgMetaTags({ title, description, image, url, type });
  const html = injectOgIntoHtml(readFrontendIndex(), { title, description, metaTags });
  return html;
}

async function getDefaultOgImage() {
  const latest = await prisma.article.findFirst({
    where: { status: 'published' },
    orderBy: { publishedAt: 'desc' },
    select: { ogImage: true, coverImage: true },
  });
  return latest?.ogImage || latest?.coverImage || '';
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
  const pageTitle = `${title} | ${brand.articleTitleSuffix || brand.siteName}`;

  return renderOgPage({
    title: pageTitle,
    description,
    image,
    url: requestUrl || `${SITE_URL}/articles/${slug}`,
    type: 'article',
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

  return renderOgPage({
    title: `${title} | ${brand.siteName}`,
    description,
    image,
    url: requestUrl || `${SITE_URL}/videos/${slug}`,
    type: 'video.other',
  });
}

export async function renderHomeOg(requestUrl) {
  const brand = (await getSiteContent(prisma)).brand || DEFAULT_SITE_CONTENT.brand;
  const image = await getDefaultOgImage();

  return renderOgPage({
    title: brand.metaTitle || brand.siteName,
    description: brand.metaDescription || brand.footerDescription?.replace(/\n/g, ' '),
    image,
    url: requestUrl || `${SITE_URL}/`,
    type: 'website',
  });
}
