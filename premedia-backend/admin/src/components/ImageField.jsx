import { useRef, useState } from 'react';
import { api, API_BASE } from '../api';

function resolvePreviewUrl(url) {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://')) return url;
  if (url.startsWith('/')) return `${API_BASE}${url}`;
  return url;
}

export default function ImageField({ label, value, onChange, required }) {
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      const res = await api.upload(file);
      // OG 欄位優先使用 1200×630 裁切；其餘用壓縮後主圖
      const preferOg = /og/i.test(label || '');
      onChange((preferOg && res.data.ogUrl) || res.data.url);
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  const preview = resolvePreviewUrl(value);

  return (
    <label>
      {label}
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="https://... 或 /uploads/..."
        required={required}
      />
      <div style={{ display: 'flex', gap: 8, marginTop: 8, flexWrap: 'wrap' }}>
        <button type="button" className="btn btn-secondary" onClick={() => inputRef.current?.click()} disabled={uploading}>
          {uploading ? '上傳中...' : '上傳圖片'}
        </button>
        <input ref={inputRef} type="file" accept="image/*" hidden onChange={handleUpload} />
      </div>
      {error && <div className="error" style={{ marginTop: 8 }}>{error}</div>}
      {preview && (
        <img src={preview} alt="預覽" className="image-preview" onError={(e) => { e.target.style.display = 'none'; }} />
      )}
    </label>
  );
}
