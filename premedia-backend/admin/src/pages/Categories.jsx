import { useEffect, useState } from 'react';
import { api } from '../api';

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ slug: '', name: '', description: '', sortOrder: 0, isActive: true, accentColor: '#E85D2C' });
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState('');

  const load = () => api.getCategories().then((res) => setCategories(res.data));

  useEffect(() => { load(); }, []);

  const reset = () => {
    setForm({ slug: '', name: '', description: '', sortOrder: 0, isActive: true, accentColor: '#E85D2C' });
    setEditId(null);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (editId) await api.updateCategory(editId, form);
      else await api.createCategory(form);
      reset();
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  const startEdit = (cat) => {
    setEditId(cat.id);
    setForm({
      slug: cat.slug,
      name: cat.name,
      description: cat.description || '',
      sortOrder: cat.sortOrder,
      isActive: cat.isActive !== false,
      accentColor: cat.accentColor || '#E85D2C',
    });
  };

  const handleDelete = async (id) => {
    if (!confirm('確定刪除此分類？')) return;
    try {
      await api.deleteCategory(id);
      load();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <>
      <div className="admin-header"><h2>分類</h2></div>
      <div className="card" style={{ marginBottom: 24 }}>
        <h3 style={{ marginTop: 0 }}>{editId ? '編輯分類' : '新增分類'}</h3>
        <p className="muted">前台 AI 新動態子頁會依 slug 自動產生路由：/ai-news/{'{slug}'}</p>
        {error && <div className="error">{error}</div>}
        <form className="form-grid" onSubmit={handleSubmit}>
          <label>Slug<input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} required /></label>
          <label>名稱<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></label>
          <label>描述<input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></label>
          <label>排序<input type="number" value={form.sortOrder} onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })} /></label>
          <label>標籤色<input type="color" value={form.accentColor} onChange={(e) => setForm({ ...form, accentColor: e.target.value })} /></label>
          <label style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <input type="checkbox" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} />
            啟用（停用後前台不顯示）
          </label>
          <div className="form-actions">
            <button className="btn btn-primary" type="submit">{editId ? '更新' : '新增'}</button>
            {editId && <button type="button" className="btn btn-secondary" onClick={reset}>取消</button>}
          </div>
        </form>
      </div>
      <div className="card">
        <table className="table">
          <thead>
            <tr><th>名稱</th><th>Slug</th><th>排序</th><th>狀態</th><th></th></tr>
          </thead>
          <tbody>
            {categories.map((c) => (
              <tr key={c.id}>
                <td>{c.name}</td>
                <td>{c.slug}</td>
                <td>{c.sortOrder}</td>
                <td>{c.isActive !== false ? '啟用' : '停用'}</td>
                <td style={{ textAlign: 'right' }}>
                  <button className="btn btn-secondary" style={{ marginRight: 8 }} onClick={() => startEdit(c)}>編輯</button>
                  <button className="btn btn-danger" onClick={() => handleDelete(c.id)}>刪除</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
