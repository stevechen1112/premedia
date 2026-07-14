import { normalizeRichContent } from './richContent.js';

function styleObjectToString(style) {
  return Object.entries(style)
    .filter(([, value]) => value !== undefined && value !== null && value !== '')
    .map(([key, value]) => `${key}: ${value};`)
    .join(' ');
}

function getLineBounds(text, index) {
  const start = text.lastIndexOf('\n', index - 1) + 1;
  const endIndex = text.indexOf('\n', index);
  const end = endIndex === -1 ? text.length : endIndex;
  return { start, end };
}

function stripBlockTags(text) {
  return text
    .replace(/^<p[^>]*>/i, '')
    .replace(/<\/p>$/i, '')
    .replace(/^<div[^>]*>/i, '')
    .replace(/<\/div>$/i, '')
    .trim();
}

function wrapSelection(text, start, end, before, after, placeholder = '文字') {
  const selected = text.slice(start, end) || placeholder;
  const next = text.slice(0, start) + before + selected + after + text.slice(end);
  const cursorStart = start + before.length;
  const cursorEnd = cursorStart + selected.length;
  return { next, cursorStart, cursorEnd };
}

export function applyInlineStyle(text, start, end, style, placeholder = '文字') {
  const styleAttr = styleObjectToString(style);
  return wrapSelection(text, start, end, `<span style="${styleAttr}">`, '</span>', placeholder);
}

function wrapLineAsTag(text, start, end, tag, { replaceHeading = false } = {}) {
  const blockStart = getLineBounds(text, start).start;
  const blockEnd = getLineBounds(text, end - 1 || 0).end;
  const block = text.slice(blockStart, blockEnd);
  const lines = block.split('\n');
  const updated = lines
    .map((line) => {
      let inner = stripBlockTags(line);
      if (replaceHeading) inner = inner.replace(/^#{1,6}\s+/, '');
      inner = inner.replace(/^<h[1-6][^>]*>/i, '').replace(/<\/h[1-6]>$/i, '');
      if (!inner) inner = '標題';
      return `<${tag}>${inner}</${tag}>`;
    })
    .join('\n');
  const next = text.slice(0, blockStart) + updated + text.slice(blockEnd);
  return { next, cursorStart: blockStart, cursorEnd: blockStart + updated.length };
}

function wrapLinesAsList(text, start, end, ordered = false) {
  const blockStart = getLineBounds(text, start).start;
  const blockEnd = getLineBounds(text, end - 1 || 0).end;
  const block = text.slice(blockStart, blockEnd);
  const lines = block.split('\n').map((line) => stripBlockTags(line));
  const items = lines
    .map((line) => line.replace(/^[-*]\s+/, '').replace(/^\d+\.\s+/, '').trim())
    .filter(Boolean);
  if (!items.length) items.push('列表項目');
  const tag = ordered ? 'ol' : 'ul';
  const updated = `<${tag}>\n${items.map((item) => `<li>${item}</li>`).join('\n')}\n</${tag}>`;
  const next = text.slice(0, blockStart) + updated + text.slice(blockEnd);
  return { next, cursorStart: blockStart, cursorEnd: blockStart + updated.length };
}

function insertAt(text, start, end, snippet) {
  const next = text.slice(0, start) + snippet + text.slice(end);
  const cursorStart = start + snippet.length;
  return { next, cursorStart, cursorEnd: cursorStart };
}

export function buildTableHtml(rows = 3, cols = 3) {
  const safeRows = Math.min(Math.max(rows, 2), 10);
  const safeCols = Math.min(Math.max(cols, 2), 8);
  const header = `<tr>${Array.from({ length: safeCols }, (_, i) => `<th>標題 ${i + 1}</th>`).join('')}</tr>`;
  const bodyRows = Array.from({ length: safeRows - 1 }, () =>
    `<tr>${Array.from({ length: safeCols }, () => '<td>內容</td>').join('')}</tr>`,
  ).join('\n');
  return `<table>\n<thead>\n${header}\n</thead>\n<tbody>\n${bodyRows}\n</tbody>\n</table>`;
}

export function insertTable(text, start, end, rows, cols) {
  return insertAt(text, start, end, `\n\n${buildTableHtml(rows, cols)}\n\n`);
}

export function applyMarkdownAction(action, text, selectionStart, selectionEnd) {
  switch (action) {
    case 'bold':
      return wrapSelection(text, selectionStart, selectionEnd, '<strong>', '</strong>', '粗體文字');
    case 'italic':
      return wrapSelection(text, selectionStart, selectionEnd, '<em>', '</em>', '斜體文字');
    case 'strike':
      return wrapSelection(text, selectionStart, selectionEnd, '<del>', '</del>', '刪除線');
    case 'code':
      return wrapSelection(text, selectionStart, selectionEnd, '<code>', '</code>', 'code');
    case 'h1':
      return wrapLineAsTag(text, selectionStart, selectionEnd, 'h1', { replaceHeading: true });
    case 'h2':
      return wrapLineAsTag(text, selectionStart, selectionEnd, 'h2', { replaceHeading: true });
    case 'h3':
      return wrapLineAsTag(text, selectionStart, selectionEnd, 'h3', { replaceHeading: true });
    case 'size-body':
      return applyInlineStyle(text, selectionStart, selectionEnd, { 'font-size': '18px' }, '正文');
    case 'size-sm':
      return applyInlineStyle(text, selectionStart, selectionEnd, { 'font-size': '14px' }, '小字');
    case 'size-lg':
      return applyInlineStyle(text, selectionStart, selectionEnd, { 'font-size': '36px' }, '大標題');
    case 'color-orange':
      return applyInlineStyle(text, selectionStart, selectionEnd, { color: '#E85D2C' }, '重點文字');
    case 'color-navy':
      return applyInlineStyle(text, selectionStart, selectionEnd, { color: '#1B2A5E' }, '重點文字');
    case 'ul':
      return wrapLinesAsList(text, selectionStart, selectionEnd, false);
    case 'ol':
      return wrapLinesAsList(text, selectionStart, selectionEnd, true);
    case 'quote':
      return wrapSelection(text, selectionStart, selectionEnd, '<blockquote>', '</blockquote>', '引用文字');
    case 'link':
      return wrapSelection(
        text,
        selectionStart,
        selectionEnd,
        '<a href="https://">',
        '</a>',
        '連結文字',
      );
    case 'image':
      return wrapSelection(
        text,
        selectionStart,
        selectionEnd,
        '<img src="https://" alt="',
        '" />',
        '圖片描述',
      );
    case 'hr':
      return insertAt(text, selectionStart, selectionEnd, '\n<hr />\n');
    case 'align-center':
      return wrapSelection(
        text,
        selectionStart,
        selectionEnd,
        '<p style="text-align: center;">',
        '</p>',
        '置中文字',
      );
    case 'table':
      return insertTable(text, selectionStart, selectionEnd, 3, 3);
    case 'codeblock':
      return wrapSelection(text, selectionStart, selectionEnd, '<pre><code>', '</code></pre>', '程式碼');
    default:
      return { next: text, cursorStart: selectionStart, cursorEnd: selectionEnd };
  }
}

export { normalizeRichContent, normalizeRichContent as normalizeArticleContent };

export const MARKDOWN_TOOLBAR = [
  {
    label: '對齊',
    items: [
      { action: 'align-center', label: '置中', title: '文字置中' },
    ],
  },
  {
    label: '文字',
    items: [
      { action: 'bold', label: 'B', title: '粗體' },
      { action: 'italic', label: 'I', title: '斜體' },
      { action: 'strike', label: 'S', title: '刪除線' },
      { action: 'code', label: '</>', title: '行內程式碼' },
    ],
  },
  {
    label: '標題',
    items: [
      { action: 'h1', label: 'H1', title: '一級標題' },
      { action: 'h2', label: 'H2', title: '二級標題' },
      { action: 'h3', label: 'H3', title: '三級標題' },
    ],
  },
  {
    label: '字級',
    items: [
      { action: 'size-lg', label: '大標', title: '36px 大標題' },
      { action: 'size-body', label: '正文', title: '18px 正文' },
      { action: 'size-sm', label: '小字', title: '14px 小字' },
    ],
  },
  {
    label: '顏色',
    items: [
      { action: 'color-orange', label: '橙', title: '品牌橘色重點' },
      { action: 'color-navy', label: '藍', title: '品牌藍色重點' },
    ],
  },
  {
    label: '區塊',
    items: [
      { action: 'ul', label: '• 列表', title: '項目符號列表' },
      { action: 'ol', label: '1. 列表', title: '編號列表' },
      { action: 'quote', label: '引用', title: '引述段落' },
      { action: 'hr', label: '—', title: '分隔線' },
      { action: 'codeblock', label: '程式', title: '程式碼區塊' },
    ],
  },
  {
    label: '插入',
    items: [
      { action: 'link', label: '連結', title: '插入連結' },
      { action: 'image', label: '圖片', title: '插入圖片' },
      { action: 'table', label: '表格', title: '插入表格' },
    ],
  },
];
