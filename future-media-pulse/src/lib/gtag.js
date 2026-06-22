export const GA_MEASUREMENT_ID = 'G-6ZN1HY4NXZ';

export function trackPageView(path) {
  if (typeof window.gtag !== 'function') return;
  window.gtag('config', GA_MEASUREMENT_ID, { page_path: path });
}
