import { useEffect, useState } from 'react';
import { api } from '../api';
import ImageField from '../components/ImageField';

export default function SiteSettings() {
  const [heroImage, setHeroImage] = useState('');
  const [adBanner, setAdBanner] = useState({ mode: 'placeholder', title: 'ADVERTISING SPACE', imageUrl: '', linkUrl: '' });
  const [timeline, setTimeline] = useState([]);
  const [form, setForm] = useState({ title: '', description: '', sortOrder: 0, icon: 'Building' });
  const [editId, setEditId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  const load = async () => {
    const [settingsRes, timelineRes, adRes] = await Promise.all([
      api.getSettings(),
      api.getServiceTimeline(),
      api.getAdBanner(),
    ]);
    const hero = settingsRes.data.find((s) => s.key === 'courseHeroImage');
    setHeroImage(hero?.value || '');
    setAdBanner(adRes.data);
    setTimeline(timelineRes.data);
  };

  useEffect(() => { load(); }, []);

  const saveAdBanner = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      await api.updateAdBanner(adBanner);
      setMessage('廣告位已儲存');
    } catch (err) {
      setMessage(err.message);
    } finally {
      setSaving(false);
    }
  };

  const saveHero = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      await api.updateSetting('courseHeroImage', heroImage);
      setMessage('課程 Hero 圖已儲存');
    } catch (err) {
      setMessage(err.message);
    } finally {
      setSaving(false);
    }
  };

  const saveTimeline = async (e) => {
    e.preventDefault();
    if (editId) await api.updateServiceTimeline(editId, form);
    else await api.createServiceTimeline(form);
    setForm({ title: '', description: '', sortOrder: 0, icon: 'Building' });
    setEditId(null);
    load();
  };

  const startEdit = (item) => {
    setEditId(item.id);
    setForm({ title: item.title, description: item.description, sortOrder: item.sortOrder, icon: item.icon || 'Building' });
  };

  const handleDelete = async (id) => {
    if (!confirm('確定刪除？')) return;
    try {
      await api.deleteServiceTimeline(id);
      load();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <>
      <div className="admin-header"><h2>網站設定</h2></div>

      <div className="card" style={{ marginBottom: 24 }}>
        <h3 style={{ marginTop: 0 }}>首頁廣告位</h3>
        <form className="form-grid" onSubmit={saveAdBanner}>
          <label>
            顯示模式
            <select value={adBanner.mode} onChange={(e) => setAdBanner({ ...adBanner, mode: e.target.value })}>
              <option value="placeholder">佔位文字</option>
              <option value="image">圖片廣告</option>
            </select>
          </label>
          {adBanner.mode === 'placeholder' ? (
            <label>佔位文字<input value={adBanner.title} onChange={(e) => setAdBanner({ ...adBanner, title: e.target.value })} /></label>
          ) : (
            <>
              <ImageField label="廣告圖片" value={adBanner.imageUrl} onChange={(v) => setAdBanner({ ...adBanner, imageUrl: v })} required />
              <label>點擊連結<input value={adBanner.linkUrl} onChange={(e) => setAdBanner({ ...adBanner, linkUrl: e.target.value })} placeholder="https://..." /></label>
            </>
          )}
          <button className="btn btn-primary" type="submit" disabled={saving}>儲存廣告位</button>
        </form>
      </div>

      <div className="card" style={{ marginBottom: 24 }}>
        <h3 style={{ marginTop: 0 }}>課程頁 Hero 圖</h3>
        {message && <div className="error" style={{ background: message.includes('已') ? '#dcfce7' : undefined, color: message.includes('已') ? '#166534' : undefined }}>{message}</div>}
        <form className="form-grid" onSubmit={saveHero}>
          <ImageField label="Hero 圖片" value={heroImage} onChange={setHeroImage} required />
          <button className="btn btn-primary" type="submit" disabled={saving}>{saving ? '儲存中...' : '儲存 Hero 圖'}</button>
        </form>
      </div>

      <div className="card">
        <h3 style={{ marginTop: 0 }}>課程頁服務流程</h3>
        <form className="form-grid" onSubmit={saveTimeline} style={{ marginBottom: 24 }}>
          <label>標題<input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required /></label>
          <label>描述<textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required /></label>
          <label>排序<input type="number" value={form.sortOrder} onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })} /></label>
          <label>Icon
            <select value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })}>
              {['Building', 'User', 'Monitor', 'Settings', 'Headphones'].map((i) => <option key={i}>{i}</option>)}
            </select>
          </label>
          <div className="form-actions">
            <button className="btn btn-primary" type="submit">{editId ? '更新' : '新增'}</button>
            {editId && <button type="button" className="btn btn-secondary" onClick={() => { setEditId(null); setForm({ title: '', description: '', sortOrder: 0, icon: 'Building' }); }}>取消</button>}
          </div>
        </form>
        <table className="table">
          <thead><tr><th>標題</th><th>排序</th><th></th></tr></thead>
          <tbody>
            {timeline.map((item) => (
              <tr key={item.id}>
                <td>{item.title}</td>
                <td>{item.sortOrder}</td>
                <td style={{ textAlign: 'right' }}>
                  <button className="btn btn-secondary" style={{ marginRight: 8 }} onClick={() => startEdit(item)}>編輯</button>
                  <button className="btn btn-danger" onClick={() => handleDelete(item.id)}>刪除</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
