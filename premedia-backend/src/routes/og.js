import { renderArticleOg, renderVideoOg, renderHomeOg } from '../lib/ogMeta.js';

function canonicalUrl(request, pathname) {
  const proto = request.headers['x-forwarded-proto'] || 'https';
  const host = request.headers['x-forwarded-host'] || request.headers.host;
  return `${proto}://${host}${pathname}`;
}

export async function ogRoutes(fastify) {
  fastify.get('/og/', async (request, reply) => {
    const html = await renderHomeOg(canonicalUrl(request, '/'));
    return reply.type('text/html; charset=utf-8').send(html);
  });

  fastify.get('/og/articles/:slug', async (request, reply) => {
    const { slug } = request.params;
    const html = await renderArticleOg(slug, canonicalUrl(request, `/articles/${slug}`));
    if (!html) return reply.code(404).send({ error: 'Article not found' });
    return reply.type('text/html; charset=utf-8').send(html);
  });

  fastify.get('/og/videos/:slug', async (request, reply) => {
    const { slug } = request.params;
    const html = await renderVideoOg(slug, canonicalUrl(request, `/videos/${slug}`));
    if (!html) return reply.code(404).send({ error: 'Video not found' });
    return reply.type('text/html; charset=utf-8').send(html);
  });
}
