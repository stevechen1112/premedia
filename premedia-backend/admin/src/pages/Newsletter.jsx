import { useEffect, useState } from 'react';
import { api } from '../api';

function toCsv(items) {
  const header = ['Email', '來源', '訂閱時間'];
  const rows = items.map((s) => [
    s.email,
    s.source,
    new Date(s.subscribedAt).toLocaleString('zh-TW'),
  ]);
  return [header, ...rows]
    .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
    .join('\n');
}

export default function Newsletter() {
  const [items, setItems] = useState([]);
  const [query, setQuery] = useState('');

  useEffect(() => {
    api.getNewsletter().then((res) => setItems(res.data));
  }, []);

  const filtered = items.filter((s) => {
    const q = query.trim().toLowerCase();
    return !q || s.email.toLowerCase().includes(q);
  });

  const exportCsv = () => {
    const blob = new Blob(['\uFEFF' + toCsv(filtered)], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `newsletter-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <div className="admin-header">
        <h2>訂閱名單 ({items.length})</h2>
        <button className="btn btn-primary" onClick={exportCsv} disabled={filtered.length === 0}>
          匯出 CSV
        </button>
      </div>
      <div className="card">
        <div className="search-bar">
          <input placeholder="搜尋 Email..." value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <table className="table">
          <thead><tr><th>Email</th><th>來源</th><th>訂閱時間</th></tr></thead>
          <tbody>
            {filtered.map((s) => (
              <tr key={s.id}>
                <td><a href={`mailto:${s.email}`}>{s.email}</a></td>
                <td>{s.source}</td>
                <td>{new Date(s.subscribedAt).toLocaleString('zh-TW')}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <p className="muted">尚無訂閱者</p>}
      </div>
    </>
  );
}
