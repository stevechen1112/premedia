import { useRef, useState } from 'react';
import {
  applyMarkdownAction,
  MARKDOWN_TOOLBAR,
  normalizeRichContent,
  insertTable,
} from '../lib/markdownEditor';

export default function MarkdownField({ label, value, onChange, rows = 16, required }) {
  const [preview, setPreview] = useState(false);
  const [tableOpen, setTableOpen] = useState(false);
  const [tableRows, setTableRows] = useState(3);
  const [tableCols, setTableCols] = useState(3);
  const textareaRef = useRef(null);

  const applyChange = (next, cursorStart, cursorEnd) => {
    onChange(next);
    requestAnimationFrame(() => {
      const el = textareaRef.current;
      if (!el) return;
      el.focus();
      el.setSelectionRange(cursorStart, cursorEnd);
    });
  };

  const runAction = (action) => {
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

  const insertTableWithSize = () => {
    const el = textareaRef.current;
    if (!el) return;
    const start = el.selectionStart ?? 0;
    const end = el.selectionEnd ?? 0;
    const { next, cursorStart, cursorEnd } = insertTable(value || '', start, end, tableRows, tableCols);
    applyChange(next, cursorStart, cursorEnd);
    setTableOpen(false);
  };

  return (
    <div className="markdown-field">
      <div className="markdown-field-header">
        <div>
          <span>{label}</span>
          <p className="markdown-field-hint">支援 HTML 格式，請先選取文字再按工具列；預覽與前台顯示一致</p>
        </div>
        <button
          type="button"
          className="btn btn-secondary"
          style={{ padding: '6px 12px' }}
          onClick={() => setPreview((p) => !p)}
        >
          {preview ? '編輯' : '預覽'}
        </button>
      </div>

      {!preview && (
        <div className="markdown-toolbar">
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
      )}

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

      {preview ? (
        <div
          className="markdown-preview rich-content card"
          dangerouslySetInnerHTML={{ __html: normalizeRichContent(value || '') }}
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
