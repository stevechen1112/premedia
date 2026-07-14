const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://premierbiz.com.tw').replace(/\/$/, '');

/** Prefer configured canonical host (avoids www duplication). */
export function absoluteUrl(url) {
  if (!url) return SITE_URL;
  if (/^https?:\/\//i.test(url)) return url;
  return `${SITE_URL}${url.startsWith('/') ? url : `/${url}`}`;
}

export { SITE_URL };
