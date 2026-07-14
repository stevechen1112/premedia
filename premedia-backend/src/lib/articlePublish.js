const ALLOWED_STATUSES = ['draft', 'scheduled', 'published'];

/** datetime-local 字串視為台北時間，轉為 UTC Date */
export function parseTaipeiDatetimeLocal(raw) {
  if (!raw) return null;
  if (/[Zz]|[+-]\d{2}:?\d{2}$/.test(raw)) {
    const d = new Date(raw);
    return Number.isNaN(d.getTime()) ? null : d;
  }
  const normalized = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(raw) ? `${raw}:00` : raw;
  const d = new Date(`${normalized}+08:00`);
  return Number.isNaN(d.getTime()) ? null : d;
}

export function formatDatetimeLocalTaipei(value) {
  if (!value) return '';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '';

  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Taipei',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(d);

  const get = (type) => parts.find((p) => p.type === type)?.value ?? '';
  return `${get('year')}-${get('month')}-${get('day')}T${get('hour')}:${get('minute')}`;
}

/** 發布狀態解析（文章、影音等共用） */
export function resolveArticlePublish(body, existing) {
  const status = body.status ?? existing?.status ?? 'draft';

  if (!ALLOWED_STATUSES.includes(status)) {
    const err = new Error(`無效的發布狀態：${status}`);
    err.statusCode = 400;
    throw err;
  }

  if (status === 'scheduled') {
    const raw = body.publishAt ?? existing?.publishAt;
    if (!raw) {
      const err = new Error('預約發布需設定發布時間');
      err.statusCode = 400;
      throw err;
    }
    const publishAt = raw instanceof Date ? raw : parseTaipeiDatetimeLocal(String(raw));
    if (!publishAt || Number.isNaN(publishAt.getTime())) {
      const err = new Error('預約發布時間格式無效');
      err.statusCode = 400;
      throw err;
    }
    if (publishAt <= new Date()) {
      return { status: 'published', publishAt: null, publishedAt: publishAt };
    }
    return { status: 'scheduled', publishAt, publishedAt: null };
  }

  if (status === 'published') {
    let publishedAt = null;
    if (body.publishedAt !== undefined && body.publishedAt !== null && body.publishedAt !== '') {
      publishedAt = new Date(body.publishedAt);
    } else if (existing?.publishedAt) {
      publishedAt = existing.publishedAt;
    } else {
      publishedAt = new Date();
    }
    return { status: 'published', publishAt: null, publishedAt };
  }

  return { status: 'draft', publishAt: null, publishedAt: null };
}

export function formatArticleForAdmin(article) {
  return {
    ...article,
    publishedAt: article.publishedAt?.toISOString().slice(0, 10) || '',
    publishAt: formatDatetimeLocalTaipei(article.publishAt),
  };
}

export function formatVideoForAdmin(video) {
  return {
    publishAt: formatDatetimeLocalTaipei(video.publishAt),
    displayPublishedAt: video.displayPublishedAt || '',
  };
}
