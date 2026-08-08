/**
 * One-time SEO slug hygiene: lowercase + vedio→video.
 * Keep this map until old URLs no longer appear in Search Console / external links.
 */

function toCanonicalSlug(slug) {
  return String(slug ?? '')
    .trim()
    .toLowerCase()
    .replace(/vedio/g, 'video');
}

/** @type {Record<string, string>} oldSlug → newSlug */
export const ARTICLE_SLUG_REDIRECTS = Object.freeze({
  'AI-Native-Startup': 'ai-native-startup',
  'AI-news-0608': 'ai-news-0608',
  'AI-news-0615': 'ai-news-0615',
  'AI-news-0622': 'ai-news-0622',
  'AI-news-0629': 'ai-news-0629',
  'AI-news-0706': 'ai-news-0706',
  'Apple-Intelligence-siri-AI': 'apple-intelligence-siri-ai',
  'Claude-Design-update-0617': 'claude-design-update-0617',
  'Microsoft-AI-system': 'microsoft-ai-system',
  'Microsoft-Copilot-Cowork': 'microsoft-copilot-cowork',
  'OpenAI-Codex-update': 'openai-codex-update',
  'what-is-AI-Agent': 'what-is-ai-agent',
  'what-is-Claude-Cowork': 'what-is-claude-cowork',
  'what-is-LLM': 'what-is-llm',
});

/** @type {Record<string, string>} oldSlug → newSlug */
export const VIDEO_SLUG_REDIRECTS = Object.freeze({
  'AI-black-hole': 'ai-black-hole',
  'AI-weekly-new-0601': 'ai-weekly-new-0601',
  'AI-weekly-new-0608-vedio': 'ai-weekly-new-0608-video',
  'Claude-Fable5-suspend': 'claude-fable5-suspend',
  'Gemini-plan-travel-reduce-jetlag': 'gemini-plan-travel-reduce-jetlag',
  'HP-OpenAI-Frontier': 'hp-openai-frontier',
  'Microsoft-AI-system-vedio': 'microsoft-ai-system-video',
  'OpenAI-acquisition-Ona': 'openai-acquisition-ona',
  'claude-fable-5-redeployment-vedio': 'claude-fable-5-redeployment-video',
  'meta-AI-glasses-vedio': 'meta-ai-glasses-video',
  'meta-facebook-AI-mode': 'meta-facebook-ai-mode',
  'openAI-preview-GPT-5.6-Sol': 'openai-preview-gpt-5.6-sol',
  'samsung-openAI-workflow': 'samsung-openai-workflow',
  // 2026-07-29 follow-up: remaining lowercase vedio typos still live in production
  'cars-24-with-ai-agent-vedio': 'cars-24-with-ai-agent-video',
  'meta-muse-image-ai-vedio': 'meta-muse-image-ai-video',
  'nvidia-physical-ai-vedio': 'nvidia-physical-ai-video',
  'open-ai-gpt-live-vedio': 'open-ai-gpt-live-video',
  'sap-prior-labs-vedio': 'sap-prior-labs-video',
});

/** @type {Record<string, string>} oldSlug → newSlug */
export const CATEGORY_SLUG_REDIRECTS = Object.freeze({
  'easy-to-AI': 'easy-to-ai',
  'AI-for-industry': 'ai-for-industry',
});

/**
 * Seed/demo or removed content still seen in GSC as 404.
 * Values are absolute site paths (may cross article ↔ video).
 */
export const RETIRED_ARTICLE_REDIRECTS = Object.freeze({
  'ai-transforms-enterprise-2025': '/articles/enterprise-ai-agent-guide',
});

export const RETIRED_VIDEO_REDIRECTS = Object.freeze({
  'ai-automation-zapier-gpt': '/articles/ai-agent-enterprise-workflow',
  'taiwan-ai-startup-ecosystem': '/articles/ai-native-startup',
});

export function getArticleSlugRedirect(slug) {
  if (ARTICLE_SLUG_REDIRECTS[slug]) return ARTICLE_SLUG_REDIRECTS[slug];
  const next = toCanonicalSlug(slug);
  return next && next !== slug ? next : null;
}

export function getVideoSlugRedirect(slug) {
  if (VIDEO_SLUG_REDIRECTS[slug]) return VIDEO_SLUG_REDIRECTS[slug];
  const next = toCanonicalSlug(slug);
  return next && next !== slug ? next : null;
}

export function getCategorySlugRedirect(slug) {
  if (CATEGORY_SLUG_REDIRECTS[slug]) return CATEGORY_SLUG_REDIRECTS[slug];
  const next = toCanonicalSlug(slug);
  return next && next !== slug ? next : null;
}

/** @returns {string|null} absolute path like /articles/... */
export function getRetiredArticleRedirect(slug) {
  return RETIRED_ARTICLE_REDIRECTS[slug] || null;
}

/** @returns {string|null} absolute path like /articles/... or /videos/... */
export function getRetiredVideoRedirect(slug) {
  return RETIRED_VIDEO_REDIRECTS[slug] || null;
}

/** Build redirects from current DB rows (used by migrate script). */
export function buildRedirectForSlug(slug) {
  const next = toCanonicalSlug(slug);
  return next && next !== slug ? next : null;
}
