import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../api';
import ImageField from '../components/ImageField';
import StatusSelect from '../components/StatusSelect';
import { loadEditItem } from '../lib/loadEditItem';

const empty = {
  slug: '', title: '', description: '', image: '', icon: 'Strategy', modules: '', sortOrder: 0,
  status: 'draft', seoTitle: '', seoDescription: '',
};

export default function CourseEdit() {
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
      fetchOne: api.getCourse,
      fetchList: api.getCourses,
      id,
      mapItem: (item) => ({
        ...item,
        modules: (item.modules || []).join('\n'),
        seoTitle: item.seoTitle || '',
        seoDescription: item.seoDescription || '',
        status: item.status || 'draft',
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
        modules: form.modules.split('\n').map((s) => s.trim()).filter(Boolean),
        sortOrder: Number(form.sortOrder),
      };
      if (isNew) await api.createCourse(payload);
      else await api.updateCourse(id, payload);
      navigate('/courses');
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <p className="muted">載入中...</p>;

  if (error && !isNew && !form.title) {
    return (
      <>
        <div className="admin-header">
          <h2>編輯課程</h2>
          <Link to="/courses" className="btn btn-secondary">返回</Link>
        </div>
        <div className="card"><div className="error">{error}</div></div>
      </>
    );
  }

  return (
    <>
      <div className="admin-header">
        <h2>{isNew ? '新增課程' : '編輯課程'}</h2>
        <Link to="/courses" className="btn btn-secondary">返回</Link>
      </div>
      <div className="card">
        {error && <div className="error">{error}</div>}
        <form className="form-grid" onSubmit={handleSubmit}>
          <label>標題<input value={form.title} onChange={(e) => set('title', e.target.value)} required /></label>
          <label>Slug<input value={form.slug} onChange={(e) => set('slug', e.target.value)} required /></label>
          <label>描述<textarea value={form.description} onChange={(e) => set('description', e.target.value)} required /></label>
          <ImageField label="圖片" value={form.image} onChange={(v) => set('image', v)} required />
          <label>Icon<select value={form.icon} onChange={(e) => set('icon', e.target.value)}><option>Strategy</option><option>Tools</option><option>ROI</option></select></label>
          <label>模組（每行一項）<textarea value={form.modules} onChange={(e) => set('modules', e.target.value)} rows={5} /></label>
          <label>排序<input type="number" value={form.sortOrder} onChange={(e) => set('sortOrder', e.target.value)} /></label>
          <label>狀態<StatusSelect value={form.status} onChange={(v) => set('status', v)} /></label>
          <fieldset style={{ border: '1px solid #eee', padding: 16 }}>
            <legend>SEO</legend>
            <div className="form-grid">
              <label>SEO 標題<input value={form.seoTitle} onChange={(e) => set('seoTitle', e.target.value)} /></label>
              <label>SEO 描述<textarea value={form.seoDescription} onChange={(e) => set('seoDescription', e.target.value)} /></label>
            </div>
          </fieldset>
          <button className="btn btn-primary" type="submit">儲存</button>
        </form>
      </div>
    </>
  );
}
