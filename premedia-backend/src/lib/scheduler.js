import { prisma } from './prisma.js';

async function publishScheduledModel(model, label) {
  const now = new Date();
  const due = await prisma[model].findMany({
    where: {
      status: 'scheduled',
      publishAt: { lte: now },
    },
  });

  let published = 0;
  for (const item of due) {
    const result = await prisma[model].updateMany({
      where: { id: item.id, status: 'scheduled' },
      data: {
        status: 'published',
        publishedAt: item.publishAt,
        publishAt: null,
      },
    });
    published += result.count;
  }

  if (published > 0) {
    console.log(`[scheduler] 已自動發布 ${published} 則${label}`);
  }

  return published;
}

export async function publishScheduledArticles() {
  return publishScheduledModel('article', '文章');
}

export async function publishScheduledVideos() {
  return publishScheduledModel('video', '影音');
}

export async function publishAllScheduled() {
  const articles = await publishScheduledArticles();
  const videos = await publishScheduledVideos();
  return articles + videos;
}

export function startPublishScheduler(intervalMs = 60_000) {
  publishAllScheduled().catch((err) => console.error('[scheduler] 錯誤:', err));
  return setInterval(() => {
    publishAllScheduled().catch((err) => console.error('[scheduler] 錯誤:', err));
  }, intervalMs);
}
