import { useEffect, useState } from 'react';
import { api } from '../api';
import {
  CONSULTATION_SOURCE_LABELS,
  consultationSourceLabel,
  consultationStatusLabel,
} from '../lib/labels';

export default function Consultations() {
  const [items, setItems] = useState([]);
  const [selected, setSelected] = useState(null);
  const [statusFilter, setStatusFilter] = useState('');
  const [sourceFilter, setSourceFilter] = useState('');

  const load = () => api.getConsultations().then((res) => setItems(res.data));
  useEffect(() => { load(); }, []);

  const updateItem = async (id, data) => {
    await api.updateConsultation(id, data);
    load();
    if (selected?.id === id) {
      setSelected((prev) => (prev ? { ...prev, ...data } : prev));
    }
  };

  const filtered = items.filter(
    (c) =>
      (!statusFilter || c.status === statusFilter) &&
      (!sourceFilter || c.source === sourceFilter),
  );

  return (
    <>
      <div className="admin-header"><h2>諮詢表單</h2></div>
      <div className="card">
        <div className="toolbar">
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="">全部狀態</option>
            <option value="new">新進件</option>
            <option value="contacted">已聯絡</option>
            <option value="closed">已結案</option>
          </select>
          <select value={sourceFilter} onChange={(e) => setSourceFilter(e.target.value)}>
            <option value="">全部來源</option>
            {Object.entries(CONSULTATION_SOURCE_LABELS).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </div>
        <table className="table">
          <thead><tr><th>姓名</th><th>來源</th><th>Email</th><th>電話</th><th>狀態</th><th>時間</th><th></th></tr></thead>
          <tbody>
            {filtered.map((c) => (
              <tr key={c.id}>
                <td>{c.name}</td>
                <td>{consultationSourceLabel(c.source)}</td>
                <td><a href={`mailto:${c.email}`}>{c.email}</a></td>
                <td>{c.phone || '—'}</td>
                <td>
                  <select value={c.status} onChange={(e) => updateItem(c.id, { status: e.target.value })}>
                    <option value="new">新進件</option>
                    <option value="contacted">已聯絡</option>
                    <option value="closed">已結案</option>
                  </select>
                </td>
                <td>{new Date(c.createdAt).toLocaleString('zh-TW')}</td>
                <td><button className="btn btn-secondary" onClick={() => setSelected(c)}>詳情</button></td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <p className="muted">尚無諮詢</p>}
      </div>

      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ marginTop: 0 }}>諮詢詳情</h3>
            <p><strong>姓名：</strong>{selected.name}</p>
            <p><strong>來源：</strong>{consultationSourceLabel(selected.source)}</p>
            <p><strong>Email：</strong><a href={`mailto:${selected.email}`}>{selected.email}</a></p>
            <p><strong>電話：</strong>{selected.phone || '—'}</p>
            <p><strong>狀態：</strong>{consultationStatusLabel(selected.status)}</p>
            <p><strong>時間：</strong>{new Date(selected.createdAt).toLocaleString('zh-TW')}</p>
            <p><strong>訊息：</strong></p>
            <div style={{ background: '#f5f7fa', padding: 12, whiteSpace: 'pre-wrap' }}>{selected.message}</div>
            <label style={{ display: 'grid', gap: 6, marginTop: 16 }}>
              內部備註
              <textarea
                rows={4}
                value={selected.notes || ''}
                onChange={(e) => setSelected({ ...selected, notes: e.target.value })}
              />
            </label>
            <div className="form-actions">
              <button
                className="btn btn-primary"
                onClick={() => updateItem(selected.id, { notes: selected.notes || '' })}
              >
                儲存備註
              </button>
              <button className="btn btn-secondary" onClick={() => setSelected(null)}>關閉</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
