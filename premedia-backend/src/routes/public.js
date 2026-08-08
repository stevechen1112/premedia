import { prisma } from '../lib/prisma.js';
import {
  serializeArticle,
  serializeCategory,
  serializeCourse,
  serializeSolution,
  serializeVideo,
} from '../lib/serializers.js';
import { getAboutContent } from '../lib/about.js';
import { getAdBanner } from '../lib/adBanner.js';
import { getSiteContent } from '../lib/siteContent.js';
import {
  getArticleSlugRedirect,
  getCategorySlugRedirect,
  getRetiredArticleRedirect,
  getRetiredVideoRedirect,
  getVideoSlugRedirect,
} from '../lib/slugRedirects.js';

const published = { status: 'published' };

function getVideoFrontendSortDate(video) {
  return video.displayPublishedAt || video.publishedAt?.toISOString().slice(0, 10) || '';
}

function sortVideosForFrontend(videos) {
  return [...videos].sort((a, b) => {
    const dateCompare = getVideoFrontendSortDate(b).localeCompare(getVideoFrontendSortDate(a));
    if (dateCompare !== 0) return dateCompare;
    return new Date(b.publishedAt || 0) - new Date(a.publishedAt || 0);
  });
}

export async function publicRoutes(fastify) {
  fastify.get('/categories', async () => {
    const categories = await prisma.category.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: 'asc' },
    });
    return { data: categories.map(serializeCategory) };
  });

  fastify.get('/articles', async (request) => {
    const { category, page = '1', limit = '20' } = request.query;
    const take = Math.min(parseInt(limit, 10) || 20, 100);
    const skip = (Math.max(parseInt(page, 10) || 1, 1) - 1) * take;

    const where = { ...published };
    if (category) {
      const resolvedCategory = getCategorySlugRedirect(category) || category;
      where.category = { slug: resolvedCategory };
    }

    const [articles, total] = await Promise.all([
      prisma.article.findMany({
        where,
        include: { category: true },
        orderBy: { publishedAt: 'desc' },
        skip,
        take,
      }),
      prisma.article.count({ where }),
    ]);

    return {
      data: articles.map((a) => serializeArticle(a)),
      meta: { total, page: parseInt(page, 10) || 1, limit: take },
    };
  });

  fastify.get('/articles/:slug', async (request, reply) => {
    const article = await prisma.article.findFirst({
      where: { slug: request.params.slug, ...published },
      include: { category: true },
    });

    if (article) {
      return { data: serializeArticle(article, { includeContent: true, normalizeContent: true }) };
    }

    const redirected = getArticleSlugRedirect(request.params.slug);
    if (redirected) {
      const target = await prisma.article.findFirst({
        where: { slug: redirected, ...published },
        select: { id: true },
      });
      if (target) return reply.redirect(`/api/v1/articles/${redirected}`, 301);
    }

    const retired = getRetiredArticleRedirect(request.params.slug);
    if (retired) return reply.redirect(retired, 301);

    return reply.code(404).send({ error: 'Article not found' });
  });

  fastify.get('/videos', async () => {
    const videos = await prisma.video.findMany({
      where: published,
      orderBy: { publishedAt: 'desc' },
    });
    return { data: sortVideosForFrontend(videos).map(serializeVideo) };
  });

  fastify.get('/videos/:slug', async (request, reply) => {
    const video = await prisma.video.findFirst({
      where: { slug: request.params.slug, ...published },
    });

    if (video) {
      return { data: serializeVideo(video) };
    }

    const redirected = getVideoSlugRedirect(request.params.slug);
    if (redirected) {
      const target = await prisma.video.findFirst({
        where: { slug: redirected, ...published },
        select: { id: true },
      });
      if (target) return reply.redirect(`/api/v1/videos/${redirected}`, 301);
    }

    const retired = getRetiredVideoRedirect(request.params.slug);
    if (retired) return reply.redirect(retired, 301);

    return reply.code(404).send({ error: 'Video not found' });
  });

  fastify.get('/courses', async () => {
    const courses = await prisma.course.findMany({
      where: published,
      orderBy: { sortOrder: 'asc' },
    });
    return { data: courses.map(serializeCourse) };
  });

  fastify.get('/solutions', async () => {
    const solutions = await prisma.solution.findMany({
      where: published,
      orderBy: { sortOrder: 'asc' },
    });
    return { data: solutions.map(serializeSolution) };
  });

  fastify.get('/solutions/:slug', async (request, reply) => {
    const solution = await prisma.solution.findFirst({
      where: { slug: request.params.slug, ...published },
    });

    if (!solution) {
      return reply.code(404).send({ error: 'Solution not found' });
    }

    return { data: serializeSolution(solution) };
  });

  fastify.get('/service-timeline', async () => {
    const items = await prisma.serviceTimelineItem.findMany({
      orderBy: { sortOrder: 'asc' },
    });
    return { data: items };
  });

  fastify.get('/settings/:key', async (request, reply) => {
    const setting = await prisma.siteSetting.findUnique({
      where: { key: request.params.key },
    });

    if (!setting) {
      return reply.code(404).send({ error: 'Setting not found' });
    }

    return { data: { key: setting.key, value: setting.value } };
  });

  fastify.get('/about', async () => {
    const data = await getAboutContent(prisma);
    return { data };
  });

  fastify.get('/ad-banner', async () => {
    const data = await getAdBanner(prisma);
    return { data };
  });

  fastify.get('/site-content', async () => {
    const data = await getSiteContent(prisma);
    return { data };
  });

  fastify.post('/newsletter', async (request, reply) => {
    const { email, source = 'sidebar' } = request.body || {};

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return reply.code(400).send({ error: 'Valid email is required' });
    }

    try {
      const subscriber = await prisma.newsletterSubscriber.upsert({
        where: { email },
        create: { email, source },
        update: { source },
      });
      return reply.code(201).send({ data: { id: subscriber.id, email: subscriber.email } });
    } catch {
      return reply.code(500).send({ error: 'Failed to subscribe' });
    }
  });

  fastify.post('/consultations', async (request, reply) => {
    const { name, email, phone, message, source } = request.body || {};

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return reply.code(400).send({ error: 'Name, email, and message are required' });
    }

    const normalizedSource =
      typeof source === 'string' && source.trim()
        ? source.trim().slice(0, 64)
        : 'general-consult';

    const consultation = await prisma.consultation.create({
      data: {
        name: name.trim(),
        email: email.trim(),
        phone: phone?.trim() || null,
        source: normalizedSource,
        message: message.trim(),
      },
    });

    return reply.code(201).send({ data: { id: consultation.id } });
  });
}
