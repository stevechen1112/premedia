import DOMPurify from 'isomorphic-dompurify';

const COLOR_STYLE_REGEX =
  /^(?:#(?:[0-9a-f]{3}|[0-9a-f]{6})|rgb\(\s*(?:\d{1,3}\s*,\s*){2}\d{1,3}\s*\)|rgba\(\s*(?:\d{1,3}\s*,\s*){2}\d{1,3}\s*,\s*(?:0|1|0?\.\d+)\s*\)|hsl\(\s*\d{1,3}(?:deg)?\s*,\s*\d{1,3}%\s*,\s*\d{1,3}%\s*\)|hsla\(\s*\d{1,3}(?:deg)?\s*,\s*\d{1,3}%\s*,\s*\d{1,3}%\s*,\s*(?:0|1|0?\.\d+)\s*\))$/i;
const FONT_SIZE_STYLE_REGEX = /^\d+(?:\.\d+)?(?:px|rem|em|%)$/i;

const PURIFY_CONFIG = {
  ALLOWED_TAGS: [
    'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
    'ul', 'ol', 'li', 'blockquote', 'pre', 'code',
    'strong', 'em', 'del', 'a', 'img', 'br', 'hr',
    'table', 'thead', 'tbody', 'tr', 'th', 'td', 'div', 'span',
  ],
  ALLOWED_ATTR: ['href', 'src', 'alt', 'title', 'style', 'target', 'rel', 'class'],
  ALLOWED_STYLES: {
    '*': {
      'text-align': [/^center$/],
      'font-size': [FONT_SIZE_STYLE_REGEX],
      color: [COLOR_STYLE_REGEX],
    },
  },
};

/** 消毒 CMS HTML，阻擋 script / 事件處理器等 XSS 向量 */
export function sanitizeRichHtml(html) {
  if (!html) return '';
  return DOMPurify.sanitize(html, PURIFY_CONFIG);
}

/** 將 CMS 內容（Markdown + HTML 混用）正規化為可排版 HTML — 與前台 src/lib/richContent.js 同步 */
export function normalizeRichContent(content) {
  if (!content) return '';

  let text = content.replace(/\r\n/g, '\n');
  const { text: protectedText, placeholders } = extractProtectedBlocks(text);
  text = protectedText;

  text = text.replace(/(<\/(?:p|div|h[1-6]|ul|ol|li|blockquote)>)\n(?![\n])/g, '$1\n\n');

  text = text.replace(/^(#{1,6})\s+(.+)$/gm, (_, hashes, inner) => {
    const level = hashes.length;
    return `<h${level}>${inlineMarkdownToHtml(inner.trim())}</h${level}>`;
  });

  text = text.replace(/(?:^|\n\n)((?:[-*] .+(?:\n|$))+)/g, (match, block) => {
    const items = block
      .trim()
      .split('\n')
      .map((line) => line.replace(/^[-*]\s+/, '').trim())
      .filter(Boolean);
    if (!items.length) return match;
    return `\n\n<ul>\n${items.map((item) => `<li>${inlineMarkdownToHtml(item)}</li>`).join('\n')}\n</ul>\n`;
  });

  text = text.replace(/(?:^|\n\n)((?:\d+\. .+(?:\n|$))+)/g, (match, block) => {
    const items = block
      .trim()
      .split('\n')
      .map((line) => line.replace(/^\d+\.\s+/, '').trim())
      .filter(Boolean);
    if (!items.length) return match;
    return `\n\n<ol>\n${items.map((item) => `<li>${inlineMarkdownToHtml(item)}</li>`).join('\n')}\n</ol>\n`;
  });

  text = text.replace(/^>\s+(.+)$/gm, (_, inner) => `<blockquote>${inlineMarkdownToHtml(inner)}</blockquote>`);

  text = restoreProtectedBlocks(text, placeholders);
  text = wrapPlainTextInParagraphs(text);
  text = fixOrphanTextInLists(text);
  text = wrapTables(text);
  return sanitizeRichHtml(text);
}

function extractProtectedBlocks(text) {
  const placeholders = [];
  const protectedText = text.replace(
    /<(?:pre|code)(?:\s[^>]*)?>[\s\S]*?<\/(?:pre|code)>/gi,
    (match) => {
      const key = `__RICH_PROTECTED_${placeholders.length}__`;
      placeholders.push(match);
      return key;
    },
  );
  return { text: protectedText, placeholders };
}

function restoreProtectedBlocks(text, placeholders) {
  return placeholders.reduce(
    (result, block, index) => result.replace(`__RICH_PROTECTED_${index}__`, block),
    text,
  );
}

function wrapTables(html) {
  return html.replace(
    /<table(?:\s[^>]*)?>[\s\S]*?<\/table>/gi,
    (table) => `<div class="rich-table-scroll">${table}</div>`,
  );
}

function wrapPlainTextInParagraphs(text) {
  const blockRegex =
    /(<(?:h[1-6]|ul|ol|blockquote|pre|table|div|p)(?:\s[^>]*)?>[\s\S]*?<\/(?:h[1-6]|ul|ol|blockquote|pre|table|div|p)>|<hr\s*\/?>)/gi;

  const parts = [];
  let lastIndex = 0;
  let match;

  while ((match = blockRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(wrapTextSegment(text.slice(lastIndex, match.index)));
    }
    parts.push(match[0].trim());
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    parts.push(wrapTextSegment(text.slice(lastIndex)));
  }

  return parts.filter(Boolean).join('\n\n');
}

function wrapTextSegment(segment) {
  return segment
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      if (/^<(p|h[1-6]|ul|ol|li|blockquote|div|hr|pre|table|img)/i.test(line)) return line;
      if (line.startsWith('<p>') && line.endsWith('</p>')) return line;
      return `<p>${inlineMarkdownToHtml(line)}</p>`;
    })
    .join('\n\n');
}

function fixOrphanTextInLists(html) {
  const fixList = (tag, input) =>
    input.replace(new RegExp(`<${tag}>([\\s\\S]*?)<\\/${tag}>`, 'gi'), (full, inner) => {
      const fixed = inner.replace(
        /<\/li>\s*\n?\s*([^<\n][\s\S]*?)\s*\n?\s*(?=<li>|<\/)/gi,
        (_, text) => `</li>\n<li>${text.trim()}</li>\n`,
      );
      return `<${tag}>${fixed}</${tag}>`;
    });
  return fixList('ol', fixList('ul', html));
}

function inlineMarkdownToHtml(text) {
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/~~(.+?)~~/g, '<del>$1</del>')
    .replace(/`([^`]+)`/g, '<code>$1</code>');
}
