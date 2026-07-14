import { useEffect, useRef, useState } from 'react';
import {
  applyInlineStyle,
  applyMarkdownAction,
  buildTableHtml,
  MARKDOWN_TOOLBAR,
  normalizeRichContent,
  insertTable,
} from '../lib/markdownEditor';

const DEFAULT_FONT_SIZE = 18;
const DEFAULT_TEXT_COLOR = '#1b2a5e';

export default function MarkdownField({ label, value, onChange, rows = 16, required }) {
  const [mode, setMode] = useState('html');
  const [tableOpen, setTableOpen] = useState(false);
  const [tableRows, setTableRows] = useState(3);
  const [tableCols, setTableCols] = useState(3);
  const [fontSize, setFontSize] = useState(DEFAULT_FONT_SIZE);
  const [textColor, setTextColor] = useState(DEFAULT_TEXT_COLOR);
  const textareaRef = useRef(null);
  const previewRef = useRef(null);
  const savedRangeRef = useRef(null);
  const isPreview = mode === 'preview';

  useEffect(() => {
    if (!isPreview || !previewRef.current) return;
    previewRef.current.innerHTML = normalizeRichContent(value || '');
  }, [isPreview]);

  useEffect(() => {
    if (!isPreview || !previewRef.current) return;
    if (document.activeElement === previewRef.current) return;
    const normalized = normalizeRichContent(value || '');
    if (previewRef.current.innerHTML !== normalized) {
      previewRef.current.innerHTML = normalized;
    }
  }, [isPreview, value]);

  const applyChange = (next, cursorStart, cursorEnd) => {
    onChange(next);
    requestAnimationFrame(() => {
      const el = textareaRef.current;
      if (!el) return;
      el.focus();
      el.setSelectionRange(cursorStart, cursorEnd);
    });
  };

  const syncPreviewContent = () => {
    const html = previewRef.current?.innerHTML ?? '';
    onChange(html);
  };

  const savePreviewSelection = () => {
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0 || !previewRef.current) return;
    const range = selection.getRangeAt(0);
    if (!previewRef.current.contains(range.commonAncestorContainer)) return;
    savedRangeRef.current = range.cloneRange();
  };

  const restorePreviewSelection = () => {
    if (!previewRef.current) return;
    previewRef.current.focus();
    const selection = window.getSelection();
    if (!selection) return;
    selection.removeAllRanges();
    if (savedRangeRef.current) {
      selection.addRange(savedRangeRef.current);
      return;
    }
    const range = document.createRange();
    range.selectNodeContents(previewRef.current);
    range.collapse(false);
    selection.addRange(range);
  };

  const insertPreviewHtml = (html) => {
    restorePreviewSelection();
    document.execCommand('insertHTML', false, html);
    syncPreviewContent();
    savePreviewSelection();
  };

  const wrapPreviewSelection = (before, after, placeholder = '文字') => {
    restorePreviewSelection();
    const selection = window.getSelection();
    const text = selection?.toString() || placeholder;
    document.execCommand('insertHTML', false, `${before}${text}${after}`);
    syncPreviewContent();
    savePreviewSelection();
  };

  const applyPreviewInlineStyle = (style, placeholder = '文字') => {
    const styleAttr = Object.entries(style)
      .filter(([, styleValue]) => styleValue !== undefined && styleValue !== null && styleValue !== '')
      .map(([key, styleValue]) => `${key}: ${styleValue};`)
      .join(' ');
    wrapPreviewSelection(`<span style="${styleAttr}">`, '</span>', placeholder);
  };

  const runPreviewAction = (action) => {
    if (!previewRef.current) return;

    if (action === 'table') {
      setTableOpen(true);
      return;
    }

    switch (action) {
      case 'bold':
        restorePreviewSelection();
        document.execCommand('bold');
        break;
      case 'italic':
        restorePreviewSelection();
        document.execCommand('italic');
        break;
      case 'strike':
        restorePreviewSelection();
        document.execCommand('strikeThrough');
        break;
      case 'h1':
      case 'h2':
      case 'h3':
        restorePreviewSelection();
        document.execCommand('formatBlock', false, action.toUpperCase());
        break;
      case 'ul':
        restorePreviewSelection();
        document.execCommand('insertUnorderedList');
        break;
      case 'ol':
        restorePreviewSelection();
        document.execCommand('insertOrderedList');
        break;
      case 'quote':
        restorePreviewSelection();
        document.execCommand('formatBlock', false, 'BLOCKQUOTE');
        break;
      case 'align-center':
        restorePreviewSelection();
        document.execCommand('justifyCenter');
        break;
      case 'hr':
        restorePreviewSelection();
        document.execCommand('insertHorizontalRule');
        break;
      case 'code':
        wrapPreviewSelection('<code>', '</code>', 'code');
        return;
      case 'codeblock':
        insertPreviewHtml('<pre><code>程式碼</code></pre>');
        return;
      case 'size-lg':
        applyPreviewInlineStyle({ 'font-size': '36px' }, '大標題');
        return;
      case 'size-body':
        applyPreviewInlineStyle({ 'font-size': '18px' }, '正文');
        return;
      case 'size-sm':
        applyPreviewInlineStyle({ 'font-size': '14px' }, '小字');
        return;
      case 'color-orange':
        applyPreviewInlineStyle({ color: '#E85D2C' }, '重點文字');
        return;
      case 'color-navy':
        applyPreviewInlineStyle({ color: '#1B2A5E' }, '重點文字');
        return;
      case 'link': {
        const href = window.prompt('請輸入連結網址', 'https://');
        if (!href) return;
        wrapPreviewSelection(`<a href="${href}">`, '</a>', '連結文字');
        return;
      }
      case 'image': {
        const src = window.prompt('請輸入圖片網址', 'https://');
        if (!src) return;
        const alt = window.prompt('請輸入圖片說明', '圖片描述') || '圖片描述';
        insertPreviewHtml(`<img src="${src}" alt="${alt}" />`);
        return;
      }
      default:
        return;
    }

    syncPreviewContent();
    savePreviewSelection();
  };

  const runAction = (action) => {
    if (isPreview) {
      runPreviewAction(action);
      return;
    }

    const el = textareaRef.current;
    if (!el) return;

    if (action === 'table') {
      setTableOpen(true);
      return;
    }

    const start = el.selectionStart ?? 0;
    const end = el.selectionEnd ?? 0;
    const { next, cursorStart, cursorEnd } = applyMarkdownAction(action, value || '', start, end);
    applyChange(next, cursorStart, cursorEnd);
  };

  const applyInlineStyleToSelection = (style, placeholder) => {
    if (isPreview) {
      applyPreviewInlineStyle(style, placeholder);
      return;
    }

    const el = textareaRef.current;
    if (!el) return;
    const start = el.selectionStart ?? 0;
    const end = el.selectionEnd ?? 0;
    const { next, cursorStart, cursorEnd } = applyInlineStyle(value || '', start, end, style, placeholder);
    applyChange(next, cursorStart, cursorEnd);
  };

  const applyFontSize = () => {
    const safeSize = Number(fontSize);
    if (!Number.isFinite(safeSize)) return;
    const normalized = Math.min(Math.max(Math.round(safeSize), 12), 96);
    setFontSize(normalized);
    applyInlineStyleToSelection({ 'font-size': `${normalized}px` }, `字級 ${normalized}px`);
  };

  const applyTextColor = (nextColor = textColor) => {
    const normalized = typeof nextColor === 'string' ? nextColor.trim() : '';
    if (!/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(normalized)) return;
    setTextColor(normalized);
    applyInlineStyleToSelection({ color: normalized }, '彩色文字');
  };

  const insertTableWithSize = () => {
    if (isPreview) {
      insertPreviewHtml(buildTableHtml(tableRows, tableCols));
    } else {
      const el = textareaRef.current;
      if (!el) return;
      const start = el.selectionStart ?? 0;
      const end = el.selectionEnd ?? 0;
      const { next, cursorStart, cursorEnd } = insertTable(value || '', start, end, tableRows, tableCols);
      applyChange(next, cursorStart, cursorEnd);
    }
    setTableOpen(false);
  };

  return (
    <div className="markdown-field">
      <div className="markdown-field-header">
        <div>
          <span>{label}</span>
          <p className="markdown-field-hint">支援 HTML 格式；先選取文字，再套用字級、顏色或其他工具列樣式</p>
        </div>
        <div className="editor-mode-tabs" role="tablist" aria-label={`${label} 編輯模式`}>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'html'}
            className={`editor-mode-tab ${mode === 'html' ? 'is-active' : ''}`}
            onClick={() => setMode('html')}
          >
            HTML
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={isPreview}
            className={`editor-mode-tab ${isPreview ? 'is-active' : ''}`}
            onClick={() => setMode('preview')}
          >
            預覽
          </button>
        </div>
      </div>

      <div className="markdown-toolbar">
        <div className="markdown-toolbar-group markdown-toolbar-group--style">
          <span className="markdown-toolbar-label">樣式</span>
          <div className="markdown-toolbar-style-controls">
            <label className="markdown-toolbar-inline-field">
              <span>字級</span>
              <input
                type="number"
                min={12}
                max={96}
                step={1}
                value={fontSize}
                onChange={(e) => setFontSize(e.target.value)}
              />
              <em>px</em>
            </label>
            <button
              type="button"
              className="markdown-toolbar-btn"
              onMouseDown={(e) => e.preventDefault()}
              onClick={applyFontSize}
            >
              套用字級
            </button>
            <label className="markdown-toolbar-inline-field markdown-toolbar-color-field">
              <span>顏色</span>
              <input
                type="color"
                value={textColor}
                onChange={(e) => applyTextColor(e.target.value)}
                aria-label="選擇文字顏色"
              />
              <strong>{textColor.toUpperCase()}</strong>
            </label>
          </div>
        </div>
        {MARKDOWN_TOOLBAR.map((group) => (
          <div key={group.label} className="markdown-toolbar-group">
            <span className="markdown-toolbar-label">{group.label}</span>
            <div className="markdown-toolbar-buttons">
              {group.items.map((item) => (
                <button
                  key={item.action}
                  type="button"
                  className="markdown-toolbar-btn"
                  title={item.title}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => runAction(item.action)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {tableOpen && (
        <div className="modal-backdrop" onClick={() => setTableOpen(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ marginTop: 0 }}>插入表格</h3>
            <div className="form-grid">
              <label>
                列數（含標題列）
                <input
                  type="number"
                  min={2}
                  max={10}
                  value={tableRows}
                  onChange={(e) => setTableRows(Number(e.target.value))}
                />
              </label>
              <label>
                欄數
                <input
                  type="number"
                  min={2}
                  max={8}
                  value={tableCols}
                  onChange={(e) => setTableCols(Number(e.target.value))}
                />
              </label>
            </div>
            <div className="form-actions">
              <button type="button" className="btn btn-primary" onClick={insertTableWithSize}>
                插入
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => setTableOpen(false)}>
                取消
              </button>
            </div>
          </div>
        </div>
      )}

      {isPreview ? (
        <div
          ref={previewRef}
          className="markdown-preview markdown-preview-editable rich-content card"
          contentEditable
          suppressContentEditableWarning
          onInput={syncPreviewContent}
          onKeyUp={savePreviewSelection}
          onMouseUp={savePreviewSelection}
          onFocus={savePreviewSelection}
        />
      ) : (
        <textarea
          ref={textareaRef}
          className="markdown-textarea"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={rows}
          required={required}
        />
      )}
    </div>
  );
}
