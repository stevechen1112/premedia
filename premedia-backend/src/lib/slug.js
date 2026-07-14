/** Lowercase kebab-case slug: letters, numbers, hyphens only. */
export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function normalizeSlug(input) {
  return String(input ?? '')
    .trim()
    .toLowerCase()
    .replace(/[_\s]+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export function assertValidSlug(slug, { field = 'slug' } = {}) {
  const value = String(slug ?? '').trim();
  if (!value) {
    const err = new Error(`${field} 不可為空`);
    err.statusCode = 400;
    throw err;
  }
  if (!SLUG_PATTERN.test(value)) {
    const err = new Error(`${field} 必須為小寫英文、數字與連字號（例：ai-agent-guide）`);
    err.statusCode = 400;
    throw err;
  }
  return value;
}
