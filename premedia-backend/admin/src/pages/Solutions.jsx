import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';
import { StatusBadge } from '../components/StatusSelect';
import { PUBLIC_SITE_URL } from '../lib/labels';
import ListState from '../components/ListState';

export default function Solutions() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = () => {
    setLoading(true);
    setError('');
    api.getSolutions()
      .then((res) => setItems(res.data))
      .catch((err) => setError(err.message || '無法載入方案'))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleDelete = async (id) => {
    if (!confirm('確定刪除此方案？')) return;
    try {
      await api.deleteSolution(id);
      load();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <>
      <div className="admin-header">
        <h2>解決方案</h2>
        <Link to="/solutions/new" className="btn btn-primary">新增</Link>
      </div>
      <div className="card">
        <ListState loading={loading} error={error} empty={!loading && !error && items.length === 0} emptyMessage="尚無方案" />
        {!loading && !error && items.length > 0 && (
          <table className="table">
            <thead><tr><th>標題</th><th>Slug</th><th>狀態</th><th></th></tr></thead>
            <tbody>
              {items.map((s) => (
                <tr key={s.id}>
                  <td>{s.title}</td>
                  <td>{s.slug}</td>
                  <td><StatusBadge status={s.status} /></td>
                  <td style={{ textAlign: 'right' }}>
                    {s.status === 'published' && (
                      <a href={`${PUBLIC_SITE_URL}/solutions/${s.slug}`} target="_blank" rel="noreferrer" className="btn btn-secondary" style={{ marginRight: 8 }}>預覽</a>
                    )}
                    <Link to={`/solutions/${s.id}`} className="btn btn-secondary" style={{ marginRight: 8 }}>編輯</Link>
                    <button className="btn btn-danger" onClick={() => handleDelete(s.id)}>刪除</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}
