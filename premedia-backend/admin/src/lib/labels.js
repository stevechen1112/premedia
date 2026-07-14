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

export const CONSULTATION_SOURCE_LABELS = {
  'general-consult': '一般諮詢',
  'header-consult': '頁首立即諮詢',
  'about-consult': '關於我們諮詢',
  'solution-consult': '解決方案諮詢',
  'courses-service': '課程頁服務諮詢',
  'course-interest': '課程需求蒐集',
};

export function statusLabel(status) {
  return STATUS_LABELS[status] || status;
}

export function consultationStatusLabel(status) {
  return CONSULTATION_STATUS_LABELS[status] || status;
}

export function consultationSourceLabel(source) {
  return CONSULTATION_SOURCE_LABELS[source] || source || '未標記';
}

export const PUBLIC_SITE_URL = import.meta.env.VITE_PUBLIC_SITE_URL || 'https://premierbiz.com.tw';
