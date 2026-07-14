import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../api';
import ImageField from '../components/ImageField';
import StatusSelect from '../components/StatusSelect';
import { PUBLIC_SITE_URL, ARTICLE_STATUS_LABELS } from '../lib/labels';
import { loadEditItem } from '../lib/loadEditItem';

const empty = {
  slug: '',
  title: '',
  thumbnail: '',
  videoUrl: '',
  duration: '',
  views: 0,
  status: 'draft',
  publishAt: '',
  displayPublishedAt: '',
  seoTitle: '',
  seoDescription: '',
};

export default function VideoEdit() {
  const { id } = useParams();
  const isNew = id === 'new';
  const navigate = useNavigate();
  const [form, setForm] = useState(empty);
  const [loading, setLoading] = useState(!isNew);
  const [error, setError] = useState('');
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  useEffect(() => {
    if (isNew) return;
    setLoading(true);
    setError('');
    loadEditItem({
      fetchOne: api.getVideo,
      fetchList: api.getVideos,
      id,
      mapItem: (item) => ({
        ...item,
        videoUrl: item.videoUrl || '',
        seoTitle: item.seoTitle || '',
        seoDescription: item.seoDescription || '',
        status: item.status || 'draft',
        publishAt: item.publishAt || '',
        displayPublishedAt: item.displayPublishedAt || '',
        views: item.views ?? 0,
      }),
    })
      .then(setForm)
      .catch((err) => setError(err.message || '載入失敗'))
      .finally(() => setLoading(false));
  }, [id, isNew]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const payload = {
        ...form,
        publishAt: form.status === 'scheduled' ? form.publishAt || undefined : undefined,
        displayPublishedAt: form.displayPublishedAt || null,
      };
      if (isNew) await api.createVideo(payload);
      else await api.updateVideo(id, payload);
      navigate('/videos');
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <p className="muted">載入中...</p>;

  if (error && !isNew && !form.title) {
    return (
      <>
        <div className="admin-header">
          <h2>編輯影音</h2>
          <Link to="/videos" className="btn btn-secondary">返回</Link>
        </div>
        <div className="card">
          <div className="error">{error}</div>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="admin-header">
        <h2>{isNew ? '新增影音' : '編輯影音'}</h2>
        <div style={{ display: 'flex', gap: 8 }}>
          {!isNew && form.status === 'published' && form.slug && (
            <a href={`${PUBLIC_SITE_URL}/videos/${form.slug}`} target="_blank" rel="noreferrer" className="btn btn-secondary">預覽</a>
          )}
          <Link to="/videos" className="btn btn-secondary">返回</Link>
        </div>
      </div>
      <div className="card">
        {error && <div className="error">{error}</div>}
        <form className="form-grid" onSubmit={handleSubmit}>
          <label>標題<input value={form.title} onChange={(e) => set('title', e.target.value)} required /></label>
          <label>
            Slug
            <input value={form.slug} onChange={(e) => set('slug', e.target.value)} required />
            <span className="muted" style={{ marginTop: 6, display: 'block' }}>
              僅限小寫英文、數字與連字號。請避免 vedio 等拼字錯誤。
            </span>
          </label>
          <ImageField label="縮圖" value={form.thumbnail} onChange={(v) => set('thumbnail', v)} required />
          <label>影片連結（YouTube 等）<input value={form.videoUrl} onChange={(e) => set('videoUrl', e.target.value)} placeholder="https://www.youtube.com/watch?v=... 或 /shorts/..." /></label>
          <label>時長<input value={form.duration} onChange={(e) => set('duration', e.target.value)} placeholder="18:24" required /></label>
          <label>觀看數<input type="number" value={form.views} onChange={(e) => set('views', Number(e.target.value))} /></label>
          <fieldset style={{ border: '1px solid #dbeafe', padding: 16, background: '#f8fbff' }}>
            <legend>發布設定</legend>
            <div className="form-grid">
              <label>
                狀態
                <StatusSelect value={form.status} onChange={(v) => set('status', v)} options={ARTICLE_STATUS_LABELS} />
                <span className="muted" style={{ marginTop: 6, display: 'block' }}>
                  選擇「預約發布」可設定自動發布時間（台北時間）
                </span>
              </label>
              {form.status === 'scheduled' && (
                <label>
                  預約發布時間
                  <input
                    type="datetime-local"
                    value={form.publishAt}
                    onChange={(e) => set('publishAt', e.target.value)}
                    required
                  />
                  <span className="muted" style={{ marginTop: 6, display: 'block' }}>
                    影音將在指定時間自動發布至前台（台北時間）
                  </span>
                </label>
              )}
              <label>
                前台顯示發布日期
                <input
                  type="date"
                  value={form.displayPublishedAt}
                  onChange={(e) => set('displayPublishedAt', e.target.value)}
                />
                <span className="muted" style={{ marginTop: 6, display: 'block' }}>
                  這個日期只影響前台顯示文字，不改變實際發布時間與排序
                </span>
              </label>
            </div>
          </fieldset>
          <label>
            SEO 標題
            <input value={form.seoTitle} onChange={(e) => set('seoTitle', e.target.value)} />
            <span className="muted" style={{ marginTop: 6, display: 'block' }}>
              建議 50–55 字（目前 {[...(form.seoTitle || form.title || '')].length} 字）
            </span>
          </label>
          <label>
            SEO 描述
            <textarea value={form.seoDescription} onChange={(e) => set('seoDescription', e.target.value)} />
            <span className="muted" style={{ marginTop: 6, display: 'block' }}>
              建議 70–110 字（目前 {[...(form.seoDescription || '')].length} 字）
            </span>
          </label>
          <button className="btn btn-primary" type="submit">儲存</button>
        </form>
      </div>
    </>
  );
}
