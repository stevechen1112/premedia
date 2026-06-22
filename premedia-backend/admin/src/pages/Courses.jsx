import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';
import { StatusBadge } from '../components/StatusSelect';
import ListState from '../components/ListState';

export default function Courses() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = () => {
    setLoading(true);
    setError('');
    api.getCourses()
      .then((res) => setItems(res.data))
      .catch((err) => {
        setError(err.message || '無法載入課程，請重新整理或重新登入');
        setItems([]);
      })
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleDelete = async (id) => {
    if (!confirm('確定刪除此課程？')) return;
    try {
      await api.deleteCourse(id);
      load();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <>
      <div className="admin-header">
        <h2>課程</h2>
        <Link to="/courses/new" className="btn btn-primary">新增</Link>
      </div>
      <div className="card">
        <ListState loading={loading} error={error} empty={!loading && !error && items.length === 0} emptyMessage="尚無課程，請按「新增」建立" />
        {!loading && !error && items.length > 0 && (
          <table className="table">
            <thead><tr><th>標題</th><th>狀態</th><th>排序</th><th></th></tr></thead>
            <tbody>
              {items.map((c) => (
                <tr key={c.id}>
                  <td>{c.title}</td>
                  <td><StatusBadge status={c.status} /></td>
                  <td>{c.sortOrder}</td>
                  <td style={{ textAlign: 'right' }}>
                    <Link to={`/courses/${c.id}`} className="btn btn-secondary" style={{ marginRight: 8 }}>編輯</Link>
                    <button className="btn btn-danger" onClick={() => handleDelete(c.id)}>刪除</button>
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
