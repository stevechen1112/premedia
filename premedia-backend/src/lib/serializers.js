import { normalizeRichContent } from './richContent.js';

export function formatDate(date) {
  if (!date) return null;
  return date.toISOString().slice(0, 10);
}

export function serializeCategory(category) {
  return {
    id: category.id,
    slug: category.slug,
    name: category.name,
    description: category.description,
    sortOrder: category.sortOrder,
    isActive: category.isActive,
    accentColor: category.accentColor,
  };
}

export function serializeArticle(article, { includeContent = false, normalizeContent = false } = {}) {
  const base = {
    id: article.id,
    slug: article.slug,
    category: article.category?.name ?? article.category,
    categorySlug: article.category?.slug,
    categoryColor: article.category?.accentColor,
    title: article.title,
    excerpt: article.excerpt,
    coverImage: article.coverImage,
    author: article.author,
    publishedAt: formatDate(article.publishedAt),
    updatedAt: formatDate(article.updatedAt),
    seoTitle: article.seoTitle,
    seoDescription: article.seoDescription,
    ogImage: article.ogImage,
  };

  if (includeContent) {
    base.content = normalizeContent
      ? normalizeRichContent(article.content)
      : (article.content || '');
  }

  return base;
}

export function serializeVideo(video) {
  const publishedAt = formatDate(video.publishedAt);
  return {
    id: video.id,
    slug: video.slug,
    title: video.title,
    thumbnail: video.thumbnail,
    videoUrl: video.videoUrl,
    duration: video.duration,
    views: video.views,
    publishedAt,
    displayPublishedAt: video.displayPublishedAt || publishedAt,
    seoTitle: video.seoTitle,
    seoDescription: video.seoDescription,
    ogImage: video.ogImage,
  };
}

export function serializeCourse(course) {
  return {
    id: course.id,
    slug: course.slug,
    title: course.title,
    description: course.description,
    image: course.image,
    icon: course.icon,
    modules: course.modules,
    publishedAt: formatDate(course.publishedAt),
    seoTitle: course.seoTitle,
    seoDescription: course.seoDescription,
    ogImage: course.ogImage,
  };
}

export function serializeSolution(solution) {
  return {
    id: solution.id,
    slug: solution.slug,
    title: solution.title,
    subtitle: solution.subtitle,
    description: solution.description,
    image: solution.image,
    features: solution.features,
    publishedAt: formatDate(solution.publishedAt),
    seoTitle: solution.seoTitle,
    seoDescription: solution.seoDescription,
    ogImage: solution.ogImage,
  };
}

export function serializeUser(user) {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
  };
}
