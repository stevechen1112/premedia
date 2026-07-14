import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';
import { StatusBadge } from '../components/StatusSelect';
import { PUBLIC_SITE_URL } from '../lib/labels';

export default function Videos() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('');

  const load = () => {
    setLoading(true);
    api.getVideos().then((res) => setItems(res.data)).finally(() => setLoading(false));
  };
  useEffect(load, []);

  const handleDelete = async (id) => {
    if (!confirm('確定刪除？')) return;
    try {
      await api.deleteVideo(id);
      load();
    } catch (err) {
      alert(err.message);
    }
  };

  const filtered = items.filter((v) => !statusFilter || v.status === statusFilter);

  return (
    <>
      <div className="admin-header">
        <h2>影音</h2>
        <Link to="/videos/new" className="btn btn-primary">新增</Link>
      </div>
      <div className="card">
        <div className="toolbar" style={{ marginBottom: 16 }}>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="">全部狀態</option>
            <option value="draft">草稿</option>
            <option value="scheduled">預約發布</option>
            <option value="published">已發布</option>
          </select>
        </div>
        {loading ? <p className="muted">載入中...</p> : (
          <table className="table">
            <thead>
              <tr>
                <th>標題</th>
                <th>狀態</th>
                <th>發布日 / 排程</th>
                <th>前台顯示日</th>
                <th>觀看</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((v) => (
                <tr key={v.id}>
                  <td>{v.title}</td>
                  <td><StatusBadge status={v.status} /></td>
                  <td>
                    {v.status === 'scheduled' && v.publishAt
                      ? new Date(v.publishAt).toLocaleString('zh-TW', { hour12: false })
                      : v.publishedAt || '—'}
                  </td>
                  <td>{v.displayPublishedAt || v.publishedAt || '—'}</td>
                  <td>{v.views}</td>
                  <td style={{ textAlign: 'right' }}>
                    {v.status === 'published' && (
                      <a href={`${PUBLIC_SITE_URL}/videos/${v.slug}`} target="_blank" rel="noreferrer" className="btn btn-secondary" style={{ marginRight: 8 }}>預覽</a>
                    )}
                    <Link to={`/videos/${v.id}`} className="btn btn-secondary" style={{ marginRight: 8 }}>編輯</Link>
                    <button className="btn btn-danger" onClick={() => handleDelete(v.id)}>刪除</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {!loading && filtered.length === 0 && <p className="muted">沒有符合條件的影音</p>}
      </div>
    </>
  );
}
