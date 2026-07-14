import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../api';
import ImageField from '../components/ImageField';
import MarkdownField from '../components/MarkdownField';
import StatusSelect from '../components/StatusSelect';
import { PUBLIC_SITE_URL, ARTICLE_STATUS_LABELS } from '../lib/labels';
import { loadEditItem } from '../lib/loadEditItem';
import { useAuth } from '../auth';

const empty = {
  slug: '',
  categoryId: '',
  title: '',
  excerpt: '',
  content: '',
  coverImage: '',
  author: 'PRE MEDIA 編輯部',
  status: 'draft',
  publishAt: '',
  publishedAt: '',
  seoTitle: '',
  seoDescription: '',
  ogImage: '',
};

export default function ArticleEdit() {
  const { id } = useParams();
  const isNew = id === 'new';
  const navigate = useNavigate();
  const { user } = useAuth();
  const [form, setForm] = useState(empty);
  const [categories, setCategories] = useState([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [categoriesError, setCategoriesError] = useState('');
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const loadCategories = useCallback(async () => {
    setCategoriesLoading(true);
    setCategoriesError('');
    try {
      const res = await api.getCategories();
      setCategories(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      setCategories([]);
      setCategoriesError(err.message || '無法載入分類');
    } finally {
      setCategoriesLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!user) return;
    loadCategories();
  }, [user, loadCategories]);

  useEffect(() => {
    if (isNew) return;
    setLoading(true);
    setError('');
    loadEditItem({
      fetchOne: api.getArticle,
      fetchList: api.getArticles,
      id,
      mapItem: (article) => ({
        slug: article.slug,
        categoryId: article.categoryId,
        title: article.title,
        excerpt: article.excerpt,
        content: article.content,
        coverImage: article.coverImage,
        author: article.author,
        status: article.status || 'draft',
        publishAt: article.publishAt || '',
        publishedAt: article.publishedAt || '',
        seoTitle: article.seoTitle || '',
        seoDescription: article.seoDescription || '',
        ogImage: article.ogImage || '',
      }),
    })
      .then(setForm)
      .catch((err) => setError(err.message || '載入失敗'))
      .finally(() => setLoading(false));
  }, [id, isNew]);

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const payload = {
        ...form,
        publishAt: form.status === 'scheduled' ? form.publishAt || undefined : undefined,
        publishedAt: form.status === 'published' ? form.publishedAt || undefined : undefined,
        seoTitle: form.seoTitle || form.title,
        seoDescription: form.seoDescription || form.excerpt,
        ogImage: form.ogImage || form.coverImage,
      };
      if (isNew) await api.createArticle(payload);
      else await api.updateArticle(id, payload);
      navigate('/articles');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="muted">載入中...</p>;

  if (error && !isNew && !form.title) {
    return (
      <>
        <div className="admin-header">
          <h2>編輯文章</h2>
          <Link to="/articles" className="btn btn-secondary">返回列表</Link>
        </div>
        <div className="card"><div className="error">{error}</div></div>
      </>
    );
  }

  return (
    <>
      <div className="admin-header">
        <h2>{isNew ? '新增文章' : '編輯文章'}</h2>
        <div style={{ display: 'flex', gap: 8 }}>
          {!isNew && form.status === 'published' && form.slug && (
            <a
              href={`${PUBLIC_SITE_URL}/articles/${form.slug}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
            >
              預覽前台
            </a>
          )}
          <Link to="/articles" className="btn btn-secondary">返回列表</Link>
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
              僅限小寫英文、數字與連字號（例：ai-agent-guide）。新內容不可使用大寫。
            </span>
          </label>
          <label>
            分類
            <select
              value={form.categoryId}
              onChange={(e) => set('categoryId', e.target.value)}
              required
              disabled={categoriesLoading || categories.length === 0}
            >
              <option value="">
                {categoriesLoading ? '載入分類中...' : categories.length === 0 ? '尚無可用分類' : '選擇分類'}
              </option>
              {categories.map((c) => (
                <option key={c.id} value={c.id} disabled={c.isActive === false}>
                  {c.name}{c.isActive === false ? '（已停用）' : ''}
                </option>
              ))}
            </select>
            {categoriesError && (
              <span className="error" style={{ marginTop: 8, display: 'block' }}>
                {categoriesError}{' '}
                <button type="button" className="btn btn-secondary" style={{ marginLeft: 8 }} onClick={loadCategories}>
                  重試
                </button>
              </span>
            )}
            {!categoriesLoading && !categoriesError && categories.length === 0 && (
              <span className="muted" style={{ marginTop: 8, display: 'block' }}>
                請先到「分類」新增至少一個分類。
              </span>
            )}
          </label>
          <label>作者<input value={form.author} onChange={(e) => set('author', e.target.value)} required /></label>
          <label>摘要<textarea value={form.excerpt} onChange={(e) => set('excerpt', e.target.value)} required /></label>
          <fieldset style={{ border: '1px solid #dbeafe', padding: 16, background: '#f8fbff' }}>
            <legend>發布設定</legend>
            <div className="form-grid">
              <label>
                狀態
                <StatusSelect value={form.status} onChange={(v) => set('status', v)} options={ARTICLE_STATUS_LABELS} />
                <span className="muted" style={{ marginTop: 6, display: 'block' }}>
                  選擇「預約發布」可設定自動發布時間（僅文章支援）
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
                    文章將在指定時間自動發布至前台（台北時間）
                  </span>
                </label>
              )}
              {form.status === 'published' && (
                <label>
                  發布日期（前台顯示）
                  <input type="date" value={form.publishedAt} onChange={(e) => set('publishedAt', e.target.value)} />
                </label>
              )}
            </div>
          </fieldset>
          <MarkdownField label="內容" value={form.content} onChange={(v) => set('content', v)} required />
          <ImageField label="封面圖" value={form.coverImage} onChange={(v) => set('coverImage', v)} required />
          <fieldset style={{ border: '1px solid #eee', padding: 16 }}>
            <legend>SEO</legend>
            <div className="form-grid">
              <label>
                SEO 標題
                <input value={form.seoTitle} onChange={(e) => set('seoTitle', e.target.value)} />
                <span className="muted" style={{ marginTop: 6, display: 'block' }}>
                  建議 50–55 字（目前 {[...(form.seoTitle || form.title || '')].length} 字）；過長會被搜尋結果截斷
                </span>
              </label>
              <label>
                SEO 描述
                <textarea value={form.seoDescription} onChange={(e) => set('seoDescription', e.target.value)} />
                <span className="muted" style={{ marginTop: 6, display: 'block' }}>
                  建議 70–110 字（目前 {[...(form.seoDescription || form.excerpt || '')].length} 字）
                </span>
              </label>
              <ImageField label="OG 圖片" value={form.ogImage} onChange={(v) => set('ogImage', v)} />
            </div>
          </fieldset>
          <div className="form-actions">
            <button className="btn btn-primary" type="submit" disabled={saving}>
              {saving ? '儲存中...' : '儲存'}
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
