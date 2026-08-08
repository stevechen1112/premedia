import {
  SITE_URL,
  renderArticleOg,
  renderVideoOg,
  renderHomeOg,
  renderListPageOg,
  renderCategoryOg,
  renderSolutionOg,
} from '../lib/ogMeta.js';
import {
  getArticleSlugRedirect,
  getCategorySlugRedirect,
  getRetiredArticleRedirect,
  getRetiredVideoRedirect,
  getVideoSlugRedirect,
} from '../lib/slugRedirects.js';

/** Always prefer canonical site host (avoid www duplication in meta). */
function canonicalUrl(pathname) {
  const path = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `${SITE_URL}${path === '/' ? '/' : path}`;
}

export async function ogRoutes(fastify) {
  fastify.get('/og/', async (_request, reply) => {
    const html = await renderHomeOg(canonicalUrl('/'));
    return reply.type('text/html; charset=utf-8').send(html);
  });

  fastify.get('/og/ai-news', async (_request, reply) => {
    const html = await renderListPageOg('ai-news', canonicalUrl('/ai-news'));
    return reply.type('text/html; charset=utf-8').send(html);
  });

  fastify.get('/og/ai-news/:categorySlug', async (request, reply) => {
    const { categorySlug } = request.params;
    const html = await renderCategoryOg(categorySlug, canonicalUrl(`/ai-news/${categorySlug}`));
    if (html) return reply.type('text/html; charset=utf-8').send(html);

    const redirected = getCategorySlugRedirect(categorySlug);
    if (redirected) {
      const targetHtml = await renderCategoryOg(redirected, canonicalUrl(`/ai-news/${redirected}`));
      if (targetHtml) return reply.redirect(`/ai-news/${redirected}`, 301);
    }
    return reply.code(404).send({ error: 'Category not found' });
  });

  fastify.get('/og/articles', async (_request, reply) => {
    // Canonical list is /ai-news
    return reply.redirect('/ai-news', 301);
  });

  fastify.get('/og/articles/:slug', async (request, reply) => {
    const { slug } = request.params;
    const html = await renderArticleOg(slug, canonicalUrl(`/articles/${slug}`));
    if (html) return reply.type('text/html; charset=utf-8').send(html);

    // After DB migration: old slug 301 → new canonical
    const redirected = getArticleSlugRedirect(slug);
    if (redirected) {
      const targetHtml = await renderArticleOg(redirected, canonicalUrl(`/articles/${redirected}`));
      if (targetHtml) return reply.redirect(`/articles/${redirected}`, 301);
    }

    const retired = getRetiredArticleRedirect(slug);
    if (retired) return reply.redirect(retired, 301);

    return reply.code(404).send({ error: 'Article not found' });
  });

  fastify.get('/og/videos', async (_request, reply) => {
    const html = await renderListPageOg('videos', canonicalUrl('/videos'));
    return reply.type('text/html; charset=utf-8').send(html);
  });

  fastify.get('/og/videos/:slug', async (request, reply) => {
    const { slug } = request.params;
    const html = await renderVideoOg(slug, canonicalUrl(`/videos/${slug}`));
    if (html) return reply.type('text/html; charset=utf-8').send(html);

    const redirected = getVideoSlugRedirect(slug);
    if (redirected) {
      const targetHtml = await renderVideoOg(redirected, canonicalUrl(`/videos/${redirected}`));
      if (targetHtml) return reply.redirect(`/videos/${redirected}`, 301);
    }

    const retired = getRetiredVideoRedirect(slug);
    if (retired) return reply.redirect(retired, 301);

    return reply.code(404).send({ error: 'Video not found' });
  });

  fastify.get('/og/courses', async (_request, reply) => {
    const html = await renderListPageOg('courses', canonicalUrl('/courses'));
    return reply.type('text/html; charset=utf-8').send(html);
  });

  fastify.get('/og/solutions', async (_request, reply) => {
    const html = await renderListPageOg('solutions', canonicalUrl('/solutions'));
    return reply.type('text/html; charset=utf-8').send(html);
  });

  fastify.get('/og/solutions/:slug', async (request, reply) => {
    const { slug } = request.params;
    const html = await renderSolutionOg(slug, canonicalUrl(`/solutions/${slug}`));
    if (!html) return reply.code(404).send({ error: 'Solution not found' });
    return reply.type('text/html; charset=utf-8').send(html);
  });

  fastify.get('/og/about', async (_request, reply) => {
    const html = await renderListPageOg('about', canonicalUrl('/about'));
    return reply.type('text/html; charset=utf-8').send(html);
  });
}
