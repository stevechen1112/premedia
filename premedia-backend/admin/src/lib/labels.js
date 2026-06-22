export const STATUS_LABELS = {
  draft: '草稿',
  scheduled: '預約發布',
  published: '已發布',
};

export const ARTICLE_STATUS_LABELS = {
  draft: '草稿',
  scheduled: '預約發布',
  published: '已發布',
};

export const CONSULTATION_STATUS_LABELS = {
  new: '新進件',
  contacted: '已聯絡',
  closed: '已結案',
};

export function statusLabel(status) {
  return STATUS_LABELS[status] || status;
}

export function consultationStatusLabel(status) {
  return CONSULTATION_STATUS_LABELS[status] || status;
}

export const PUBLIC_SITE_URL = import.meta.env.VITE_PUBLIC_SITE_URL || 'https://premierbiz.com.tw';
