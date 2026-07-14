import { prisma } from '../lib/prisma.js';
import { requireRole } from './auth.js';
import { saveUpload } from '../lib/upload.js';
import { getAboutContent, DEFAULT_ABOUT_CONTENT } from '../lib/about.js';
import { getAdBanner, DEFAULT_AD_BANNER } from '../lib/adBanner.js';
import { getSiteContent, DEFAULT_SITE_CONTENT, deepMerge } from '../lib/siteContent.js';
import bcrypt from 'bcryptjs';
import {
  serializeArticle,
  serializeCategory,
  serializeCourse,
  serializeSolution,
  serializeUser,
  serializeVideo,
} from '../lib/serializers.js';
import { resolveArticlePublish, formatArticleForAdmin, formatVideoForAdmin, formatDatetimeLocalTaipei } from '../lib/articlePublish.js';
import { sanitizeRichHtml } from '../lib/richContent.js';
import { assertValidSlug } from '../lib/slug.js';

function resolveSlug(body, existing) {
  try {
    if (!existing) {
      return assertValidSlug(body.slug);
    }
    if (body.slug === undefined || body.slug === null || body.slug === '') {
      return existing.slug;
    }
    const next = String(body.slug).trim();
    if (next === existing.slug) return existing.slug;
    return assertValidSlug(next);
  } catch (err) {
    throw err;
  }
}

function resolvePublishedAt(body, existing) {
  if (body.publishedAt !== undefined && body.publishedAt !== null && body.publishedAt !== '') {
    return new Date(body.publishedAt);
  }
  if (body.status === 'published') {
    return new Date(existing?.publishedAt || Date.now());
  }
  if (body.status === 'draft') return null;
  return existing?.publishedAt ?? null;
}

function resolveDisplayPublishedAt(body, existing) {
  if (body.displayPublishedAt === undefined) return existing?.displayPublishedAt ?? null;
  if (body.displayPublishedAt === null || body.displayPublishedAt === '') return null;
  const normalized = String(body.displayPublishedAt).trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(normalized)) {
    const err = new Error('前台顯示發布日期格式無效');
    err.statusCode = 400;
    throw err;
  }
  return normalized;
}

export async function adminRoutes(fastify) {
  fastify.addHook('preHandler', requireRole('admin'));

  fastify.get('/dashboard', async () => {
    const [
      articles,
      draftArticles,
      publishedArticles,
      scheduledArticles,
      scheduledVideos,
      videos,
      courses,
      solutions,
      categories,
      subscribers,
      consultationsNew,
      consultationsTotal,
    ] = await Promise.all([
      prisma.article.count(),
      prisma.article.count({ where: { status: 'draft' } }),
      prisma.article.count({ where: { status: 'published' } }),
      prisma.article.count({ where: { status: 'scheduled' } }),
      prisma.video.count({ where: { status: 'scheduled' } }),
      prisma.video.count(),
      prisma.course.count(),
      prisma.solution.count(),
      prisma.category.count(),
      prisma.newsletterSubscriber.count(),
      prisma.consultation.count({ where: { status: 'new' } }),
      prisma.consultation.count(),
    ]);

    return {
      data: {
        articles,
        draftArticles,
        publishedArticles,
        scheduledArticles,
        scheduledVideos,
        videos,
        courses,
        solutions,
        categories,
        subscribers,
        consultationsNew,
        consultationsTotal,
      },
    };
  });

  fastify.post('/upload', async (request, reply) => {
    try {
      const file = await request.file();
      const result = await saveUpload(file);
      // ImageField can optionally prefer OG crop via result.ogUrl
      return reply.code(201).send({ data: result });
    } catch (err) {
      return reply.code(400).send({ error: err.message || 'Upload failed' });
    }
  });

  // Articles
  fastify.get('/articles', async () => {
    const articles = await prisma.article.findMany({
      include: { category: true },
      orderBy: { updatedAt: 'desc' },
    });
    return {
      data: articles.map((a) => ({
        ...serializeArticle(a, { includeContent: true }),
        status: a.status,
        categoryId: a.categoryId,
        publishAt: formatDatetimeLocalTaipei(a.publishAt) || null,
      })),
    };
  });

  fastify.get('/articles/:id', async (request, reply) => {
    const article = await prisma.article.findUnique({
      where: { id: request.params.id },
      include: { category: true },
    });
    if (!article) return reply.code(404).send({ error: 'Article not found' });
    return {
      data: {
        ...serializeArticle(article, { includeContent: true }),
        status: article.status,
        categoryId: article.categoryId,
        ...formatArticleForAdmin(article),
      },
    };
  });

  fastify.post('/articles', async (request, reply) => {
    const body = request.body || {};
    const category = await prisma.category.findUnique({ where: { id: body.categoryId } });
    if (!category) return reply.code(400).send({ error: 'Invalid categoryId' });

    let publishFields;
    let slug;
    try {
      publishFields = resolveArticlePublish(body, null);
      slug = resolveSlug(body, null);
    } catch (err) {
      return reply.code(err.statusCode || 400).send({ error: err.message });
    }

    const article = await prisma.article.create({
      data: {
        slug,
        categoryId: body.categoryId,
        title: body.title,
        excerpt: body.excerpt,
        content: sanitizeRichHtml(body.content),
        coverImage: body.coverImage,
        author: body.author,
        ...publishFields,
        seoTitle: body.seoTitle || body.title,
        seoDescription: body.seoDescription || body.excerpt,
        ogImage: body.ogImage || body.coverImage,
        createdById: request.user.id,
      },
      include: { category: true },
    });

    return reply.code(201).send({
      data: { ...serializeArticle(article, { includeContent: true }), status: article.status, categoryId: article.categoryId },
    });
  });

  fastify.put('/articles/:id', async (request, reply) => {
    const body = request.body || {};
    const existing = await prisma.article.findUnique({ where: { id: request.params.id } });
    if (!existing) return reply.code(404).send({ error: 'Article not found' });

    let publishFields;
    let slug;
    try {
      publishFields = resolveArticlePublish(body, existing);
      slug = resolveSlug(body, existing);
    } catch (err) {
      return reply.code(err.statusCode || 400).send({ error: err.message });
    }

    const article = await prisma.article.update({
      where: { id: request.params.id },
      data: {
        slug,
        categoryId: body.categoryId ?? existing.categoryId,
        title: body.title ?? existing.title,
        excerpt: body.excerpt ?? existing.excerpt,
        content: body.content !== undefined ? sanitizeRichHtml(body.content) : existing.content,
        coverImage: body.coverImage ?? existing.coverImage,
        author: body.author ?? existing.author,
        ...publishFields,
        seoTitle: body.seoTitle ?? existing.seoTitle,
        seoDescription: body.seoDescription ?? existing.seoDescription,
        ogImage: body.ogImage ?? existing.ogImage,
      },
      include: { category: true },
    });

    return {
      data: { ...serializeArticle(article, { includeContent: true }), status: article.status, categoryId: article.categoryId },
    };
  });

  fastify.delete('/articles/:id', async (request) => {
    await prisma.article.delete({ where: { id: request.params.id } });
    return { data: { success: true } };
  });

  // Categories
  fastify.get('/categories', async () => {
    const categories = await prisma.category.findMany({ orderBy: { sortOrder: 'asc' } });
    return { data: categories.map(serializeCategory) };
  });

  fastify.post('/categories', async (request, reply) => {
    const { slug, name, description, sortOrder = 0, isActive = true, accentColor = '#E85D2C' } = request.body || {};
    if (!name?.trim()) {
      return reply.code(400).send({ error: 'Slug and name are required' });
    }
    let normalizedSlug;
    try {
      normalizedSlug = resolveSlug({ slug }, null);
    } catch (err) {
      return reply.code(err.statusCode || 400).send({ error: err.message });
    }

    const category = await prisma.category.create({
      data: { slug: normalizedSlug, name: name.trim(), description, sortOrder, isActive, accentColor },
    });

    return reply.code(201).send({ data: serializeCategory(category) });
  });

  fastify.put('/categories/:id', async (request, reply) => {
    const body = request.body || {};
    const existing = await prisma.category.findUnique({ where: { id: request.params.id } });
    if (!existing) return reply.code(404).send({ error: 'Category not found' });

    let slug;
    try {
      slug = resolveSlug(body, existing);
    } catch (err) {
      return reply.code(err.statusCode || 400).send({ error: err.message });
    }

    const category = await prisma.category.update({
      where: { id: request.params.id },
      data: {
        slug,
        name: body.name ?? existing.name,
        description: body.description ?? existing.description,
        sortOrder: body.sortOrder ?? existing.sortOrder,
        isActive: body.isActive ?? existing.isActive,
        accentColor: body.accentColor ?? existing.accentColor,
      },
    });

    return { data: serializeCategory(category) };
  });

  fastify.delete('/categories/:id', async (request, reply) => {
    const count = await prisma.article.count({ where: { categoryId: request.params.id } });
    if (count > 0) {
      return reply.code(400).send({ error: 'Category has articles and cannot be deleted' });
    }
    await prisma.category.delete({ where: { id: request.params.id } });
    return { data: { success: true } };
  });

  // Videos
  fastify.get('/videos', async () => {
    const videos = await prisma.video.findMany({ orderBy: { updatedAt: 'desc' } });
    return {
      data: videos.map((v) => ({
        ...serializeVideo(v),
        status: v.status,
        publishAt: formatDatetimeLocalTaipei(v.publishAt) || null,
      })),
    };
  });

  fastify.get('/videos/:id', async (request, reply) => {
    const video = await prisma.video.findUnique({ where: { id: request.params.id } });
    if (!video) return reply.code(404).send({ error: 'Video not found' });
    return {
      data: {
        ...serializeVideo(video),
        status: video.status,
        ...formatVideoForAdmin(video),
      },
    };
  });

  fastify.post('/videos', async (request, reply) => {
    const body = request.body || {};
    let publishFields;
    let displayPublishedAt;
    let slug;
    try {
      publishFields = resolveArticlePublish(body, null);
      displayPublishedAt = resolveDisplayPublishedAt(body, null);
      slug = resolveSlug(body, null);
    } catch (err) {
      return reply.code(err.statusCode || 400).send({ error: err.message });
    }

    const video = await prisma.video.create({
      data: {
        slug,
        title: body.title,
        thumbnail: body.thumbnail,
        videoUrl: body.videoUrl || null,
        duration: body.duration,
        views: body.views ?? 0,
        ...publishFields,
        displayPublishedAt,
        seoTitle: body.seoTitle || body.title,
        seoDescription: body.seoDescription,
        ogImage: body.ogImage || body.thumbnail,
      },
    });
    return reply.code(201).send({
      data: { ...serializeVideo(video), status: video.status, ...formatVideoForAdmin(video) },
    });
  });

  fastify.put('/videos/:id', async (request, reply) => {
    const body = request.body || {};
    const existing = await prisma.video.findUnique({ where: { id: request.params.id } });
    if (!existing) return reply.code(404).send({ error: 'Video not found' });

    let publishFields;
    let displayPublishedAt;
    let slug;
    try {
      publishFields = resolveArticlePublish(body, existing);
      displayPublishedAt = resolveDisplayPublishedAt(body, existing);
      slug = resolveSlug(body, existing);
    } catch (err) {
      return reply.code(err.statusCode || 400).send({ error: err.message });
    }

    const video = await prisma.video.update({
      where: { id: request.params.id },
      data: {
        slug,
        title: body.title ?? existing.title,
        thumbnail: body.thumbnail ?? existing.thumbnail,
        videoUrl: body.videoUrl !== undefined ? (body.videoUrl || null) : existing.videoUrl,
        duration: body.duration ?? existing.duration,
        views: body.views ?? existing.views,
        ...publishFields,
        displayPublishedAt,
        seoTitle: body.seoTitle ?? existing.seoTitle,
        seoDescription: body.seoDescription ?? existing.seoDescription,
        ogImage: body.ogImage ?? existing.ogImage,
      },
    });
    return {
      data: { ...serializeVideo(video), status: video.status, ...formatVideoForAdmin(video) },
    };
  });

  fastify.delete('/videos/:id', async (request) => {
    await prisma.video.delete({ where: { id: request.params.id } });
    return { data: { success: true } };
  });

  // Courses
  fastify.get('/courses', async () => {
    const courses = await prisma.course.findMany({ orderBy: { sortOrder: 'asc' } });
    return { data: courses.map((c) => ({ ...serializeCourse(c), status: c.status, sortOrder: c.sortOrder })) };
  });

  fastify.get('/courses/:id', async (request, reply) => {
    const course = await prisma.course.findUnique({ where: { id: request.params.id } });
    if (!course) return reply.code(404).send({ error: 'Course not found' });
    return { data: { ...serializeCourse(course), status: course.status, sortOrder: course.sortOrder } };
  });

  fastify.post('/courses', async (request, reply) => {
    const body = request.body || {};
    let slug;
    try {
      slug = resolveSlug(body, null);
    } catch (err) {
      return reply.code(err.statusCode || 400).send({ error: err.message });
    }
    const course = await prisma.course.create({
      data: {
        slug,
        title: body.title,
        description: body.description,
        image: body.image,
        icon: body.icon || 'Strategy',
        modules: body.modules || [],
        sortOrder: body.sortOrder ?? 0,
        status: body.status || 'draft',
        publishedAt: resolvePublishedAt(body, null),
        seoTitle: body.seoTitle || body.title,
        seoDescription: body.seoDescription || body.description,
        ogImage: body.ogImage || body.image,
      },
    });
    return reply.code(201).send({ data: { ...serializeCourse(course), status: course.status, sortOrder: course.sortOrder } });
  });

  fastify.put('/courses/:id', async (request, reply) => {
    const body = request.body || {};
    const existing = await prisma.course.findUnique({ where: { id: request.params.id } });
    if (!existing) return reply.code(404).send({ error: 'Course not found' });

    let slug;
    try {
      slug = resolveSlug(body, existing);
    } catch (err) {
      return reply.code(err.statusCode || 400).send({ error: err.message });
    }

    const course = await prisma.course.update({
      where: { id: request.params.id },
      data: {
        slug,
        title: body.title ?? existing.title,
        description: body.description ?? existing.description,
        image: body.image ?? existing.image,
        icon: body.icon ?? existing.icon,
        modules: body.modules ?? existing.modules,
        sortOrder: body.sortOrder ?? existing.sortOrder,
        status: body.status ?? existing.status,
        publishedAt: resolvePublishedAt(body, existing),
        seoTitle: body.seoTitle ?? existing.seoTitle,
        seoDescription: body.seoDescription ?? existing.seoDescription,
        ogImage: body.ogImage ?? existing.ogImage,
      },
    });
    return { data: { ...serializeCourse(course), status: course.status, sortOrder: course.sortOrder } };
  });

  fastify.delete('/courses/:id', async (request) => {
    await prisma.course.delete({ where: { id: request.params.id } });
    return { data: { success: true } };
  });

  // Solutions
  fastify.get('/solutions', async () => {
    const solutions = await prisma.solution.findMany({ orderBy: { sortOrder: 'asc' } });
    return { data: solutions.map((s) => ({ ...serializeSolution(s), status: s.status, sortOrder: s.sortOrder })) };
  });

  fastify.get('/solutions/:id', async (request, reply) => {
    const solution = await prisma.solution.findUnique({ where: { id: request.params.id } });
    if (!solution) return reply.code(404).send({ error: 'Solution not found' });
    return { data: { ...serializeSolution(solution), status: solution.status, sortOrder: solution.sortOrder } };
  });

  fastify.post('/solutions', async (request, reply) => {
    const body = request.body || {};
    let slug;
    try {
      slug = resolveSlug(body, null);
    } catch (err) {
      return reply.code(err.statusCode || 400).send({ error: err.message });
    }
    const solution = await prisma.solution.create({
      data: {
        slug,
        title: body.title,
        subtitle: body.subtitle,
        description: body.description,
        image: body.image,
        features: body.features || [],
        sortOrder: body.sortOrder ?? 0,
        status: body.status || 'draft',
        publishedAt: resolvePublishedAt(body, null),
        seoTitle: body.seoTitle || body.title,
        seoDescription: body.seoDescription || body.description,
        ogImage: body.ogImage || body.image,
      },
    });
    return reply.code(201).send({ data: { ...serializeSolution(solution), status: solution.status, sortOrder: solution.sortOrder } });
  });

  fastify.put('/solutions/:id', async (request, reply) => {
    const body = request.body || {};
    const existing = await prisma.solution.findUnique({ where: { id: request.params.id } });
    if (!existing) return reply.code(404).send({ error: 'Solution not found' });

    let slug;
    try {
      slug = resolveSlug(body, existing);
    } catch (err) {
      return reply.code(err.statusCode || 400).send({ error: err.message });
    }

    const solution = await prisma.solution.update({
      where: { id: request.params.id },
      data: {
        slug,
        title: body.title ?? existing.title,
        subtitle: body.subtitle ?? existing.subtitle,
        description: body.description ?? existing.description,
        image: body.image ?? existing.image,
        features: body.features ?? existing.features,
        sortOrder: body.sortOrder ?? existing.sortOrder,
        status: body.status ?? existing.status,
        publishedAt: resolvePublishedAt(body, existing),
        seoTitle: body.seoTitle ?? existing.seoTitle,
        seoDescription: body.seoDescription ?? existing.seoDescription,
        ogImage: body.ogImage ?? existing.ogImage,
      },
    });
    return { data: { ...serializeSolution(solution), status: solution.status, sortOrder: solution.sortOrder } };
  });

  fastify.delete('/solutions/:id', async (request) => {
    await prisma.solution.delete({ where: { id: request.params.id } });
    return { data: { success: true } };
  });

  fastify.get('/users', async () => {
    const users = await prisma.user.findMany({ orderBy: { createdAt: 'desc' } });
    return { data: users.map(serializeUser) };
  });

  fastify.post('/users', async (request, reply) => {
    const { email, password, name } = request.body || {};
    if (!email?.trim() || !password || password.length < 6) {
      return reply.code(400).send({ error: 'Email and password (min 6 chars) are required' });
    }

    const existing = await prisma.user.findUnique({ where: { email: email.trim() } });
    if (existing) return reply.code(409).send({ error: 'Email already registered' });

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: {
        email: email.trim(),
        passwordHash,
        name: name?.trim() || null,
        role: 'admin',
      },
    });
    return reply.code(201).send({ data: serializeUser(user) });
  });

  fastify.put('/users/:id', async (request, reply) => {
    const body = request.body || {};
    const existing = await prisma.user.findUnique({ where: { id: request.params.id } });
    if (!existing) return reply.code(404).send({ error: 'User not found' });

    const user = await prisma.user.update({
      where: { id: request.params.id },
      data: {
        name: body.name ?? existing.name,
      },
    });
    return { data: serializeUser(user) };
  });

  fastify.put('/users/:id/password', async (request, reply) => {
    const { password } = request.body || {};
    if (!password || password.length < 6) {
      return reply.code(400).send({ error: '密碼至少 6 字元' });
    }

    const existing = await prisma.user.findUnique({ where: { id: request.params.id } });
    if (!existing) return reply.code(404).send({ error: 'User not found' });

    const passwordHash = await bcrypt.hash(password, 10);
    await prisma.user.update({
      where: { id: request.params.id },
      data: { passwordHash },
    });
    return { data: { success: true } };
  });

  fastify.delete('/users/:id', async (request, reply) => {
    if (request.user.id === request.params.id) {
      return reply.code(400).send({ error: '無法刪除目前登入中的帳號，請改用其他帳號登入後再操作' });
    }

    const userCount = await prisma.user.count();
    if (userCount <= 1) {
      return reply.code(400).send({ error: '系統至少需保留一個帳號' });
    }

    const existing = await prisma.user.findUnique({ where: { id: request.params.id } });
    if (!existing) {
      return reply.code(404).send({ error: '找不到此使用者' });
    }

    await prisma.user.delete({ where: { id: request.params.id } });
    return { data: { success: true } };
  });

  fastify.get('/newsletter', async () => {
    const subscribers = await prisma.newsletterSubscriber.findMany({ orderBy: { subscribedAt: 'desc' } });
    return { data: subscribers };
  });

  fastify.get('/consultations', async () => {
    const consultations = await prisma.consultation.findMany({ orderBy: { createdAt: 'desc' } });
    return { data: consultations };
  });

  fastify.patch('/consultations/:id', async (request, reply) => {
    const { status, notes } = request.body || {};
    const existing = await prisma.consultation.findUnique({ where: { id: request.params.id } });
    if (!existing) return reply.code(404).send({ error: 'Consultation not found' });

    const consultation = await prisma.consultation.update({
      where: { id: request.params.id },
      data: {
        status: status ?? existing.status,
        notes: notes !== undefined ? notes : existing.notes,
      },
    });
    return { data: consultation };
  });

  // Service timeline
  fastify.get('/service-timeline', async () => {
    const items = await prisma.serviceTimelineItem.findMany({ orderBy: { sortOrder: 'asc' } });
    return { data: items };
  });

  fastify.post('/service-timeline', async (request, reply) => {
    const { title, description, sortOrder = 0, icon = 'Building' } = request.body || {};
    if (!title?.trim()) return reply.code(400).send({ error: 'Title is required' });
    const item = await prisma.serviceTimelineItem.create({
      data: { title: title.trim(), description: description?.trim() || '', sortOrder, icon },
    });
    return reply.code(201).send({ data: item });
  });

  fastify.put('/service-timeline/:id', async (request, reply) => {
    const body = request.body || {};
    const existing = await prisma.serviceTimelineItem.findUnique({ where: { id: request.params.id } });
    if (!existing) return reply.code(404).send({ error: 'Item not found' });

    const item = await prisma.serviceTimelineItem.update({
      where: { id: request.params.id },
      data: {
        title: body.title ?? existing.title,
        description: body.description ?? existing.description,
        sortOrder: body.sortOrder ?? existing.sortOrder,
        icon: body.icon ?? existing.icon,
      },
    });
    return { data: item };
  });

  fastify.delete('/service-timeline/:id', async (request) => {
    await prisma.serviceTimelineItem.delete({ where: { id: request.params.id } });
    return { data: { success: true } };
  });

  // Site settings
  fastify.get('/settings', async () => {
    const settings = await prisma.siteSetting.findMany({ orderBy: { key: 'asc' } });
    return { data: settings };
  });

  fastify.put('/settings/:key', async (request, reply) => {
    const { value } = request.body || {};
    if (value === undefined) return reply.code(400).send({ error: 'Value is required' });

    const setting = await prisma.siteSetting.upsert({
      where: { key: request.params.key },
      create: { key: request.params.key, value: String(value) },
      update: { value: String(value) },
    });
    return { data: setting };
  });

  // About page CMS
  fastify.get('/about', async () => {
    const data = await getAboutContent(prisma);
    return { data };
  });

  fastify.put('/about', async (request) => {
    const content = { ...DEFAULT_ABOUT_CONTENT, ...(request.body || {}) };
    await prisma.siteSetting.upsert({
      where: { key: 'aboutPage' },
      create: { key: 'aboutPage', value: JSON.stringify(content) },
      update: { value: JSON.stringify(content) },
    });
    return { data: content };
  });

  fastify.get('/ad-banner', async () => {
    const data = await getAdBanner(prisma);
    return { data };
  });

  fastify.put('/ad-banner', async (request) => {
    const content = { ...DEFAULT_AD_BANNER, ...(request.body || {}) };
    await prisma.siteSetting.upsert({
      where: { key: 'adBanner' },
      create: { key: 'adBanner', value: JSON.stringify(content) },
      update: { value: JSON.stringify(content) },
    });
    return { data: content };
  });

  fastify.get('/site-content', async () => {
    const data = await getSiteContent(prisma);
    return { data };
  });

  fastify.put('/site-content', async (request) => {
    const content = deepMerge(DEFAULT_SITE_CONTENT, request.body || {});
    await prisma.siteSetting.upsert({
      where: { key: 'siteContent' },
      create: { key: 'siteContent', value: JSON.stringify(content) },
      update: { value: JSON.stringify(content) },
    });
    return { data: content };
  });
}
