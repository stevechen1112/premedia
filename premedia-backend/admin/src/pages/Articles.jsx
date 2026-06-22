import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';
import { StatusBadge } from '../components/StatusSelect';
import { PUBLIC_SITE_URL } from '../lib/labels';

export default function Articles() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const load = () => {
    setLoading(true);
    api.getArticles()
      .then((res) => setArticles(res.data))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleDelete = async (id) => {
    if (!confirm('確定刪除此文章？')) return;
    try {
      await api.deleteArticle(id);
      load();
    } catch (err) {
      alert(err.message);
    }
  };

  const filtered = articles.filter((a) => {
    const q = query.trim().toLowerCase();
    const matchQuery = !q || a.title.toLowerCase().includes(q) || a.slug.toLowerCase().includes(q);
    const matchStatus = !statusFilter || a.status === statusFilter;
    return matchQuery && matchStatus;
  });

  return (
    <>
      <div className="admin-header">
        <h2>文章</h2>
        <Link to="/articles/new" className="btn btn-primary">新增文章</Link>
      </div>
      <div className="card">
        <div className="toolbar">
          <div className="search-bar">
            <input placeholder="搜尋標題或 slug..." value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="">全部狀態</option>
            <option value="draft">草稿</option>
            <option value="scheduled">預約發布</option>
            <option value="published">已發布</option>
          </select>
        </div>
        {loading ? (
          <p className="muted">載入中...</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>標題</th>
                <th>分類</th>
                <th>狀態</th>
                <th>發布日 / 排程</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((a) => (
                <tr key={a.id}>
                  <td>{a.title}</td>
                  <td>{a.category}</td>
                  <td><StatusBadge status={a.status} /></td>
                  <td>
                    {a.status === 'scheduled' && a.publishAt
                      ? new Date(a.publishAt).toLocaleString('zh-TW', { hour12: false })
                      : a.publishedAt || '—'}
                  </td>
                  <td style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                    {a.status === 'published' && (
                      <a
                        href={`${PUBLIC_SITE_URL}/articles/${a.slug}`}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-secondary"
                        style={{ marginRight: 8 }}
                      >
                        預覽
                      </a>
                    )}
                    <Link to={`/articles/${a.id}`} className="btn btn-secondary" style={{ marginRight: 8 }}>
                      編輯
                    </Link>
                    <button className="btn btn-danger" onClick={() => handleDelete(a.id)}>刪除</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {!loading && filtered.length === 0 && <p className="muted">沒有符合條件的文章</p>}
      </div>
    </>
  );
}
