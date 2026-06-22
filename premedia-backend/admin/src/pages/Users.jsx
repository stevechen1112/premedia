import { useEffect, useState } from 'react';
import { api } from '../api';
import { useAuth } from '../auth';

export default function Users() {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ email: '', password: '', name: '' });
  const [error, setError] = useState('');

  const load = () => api.getUsers().then((res) => setUsers(res.data));
  useEffect(() => { load(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.createUser(form);
      setForm({ email: '', password: '', name: '' });
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  const resetPassword = async (id) => {
    const password = prompt('輸入新密碼（至少 6 字元）');
    if (!password) return;
    if (password.length < 6) {
      alert('密碼至少 6 字元');
      return;
    }
    try {
      await api.resetUserPassword(id, password);
      alert('密碼已更新');
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (id === currentUser?.id) {
      alert('無法刪除目前登入中的帳號，請改用其他帳號登入後再操作');
      return;
    }
    if (!confirm('確定刪除此使用者？')) return;
    try {
      await api.deleteUser(id);
      load();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <>
      <div className="admin-header"><h2>使用者管理</h2></div>

      <div className="card" style={{ marginBottom: 24 }}>
        <h3 style={{ marginTop: 0 }}>新增使用者</h3>
        <p className="muted" style={{ marginTop: 0 }}>
          在此新增的帳號皆可登入 PRE MEDIA 後台與官網。
        </p>
        {error && <div className="error">{error}</div>}
        <form className="form-grid" onSubmit={handleCreate}>
          <label>Email<input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></label>
          <label>密碼<input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required minLength={6} /></label>
          <label>名稱<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
          <button className="btn btn-primary" type="submit">新增</button>
        </form>
      </div>

      <div className="card">
        <table className="table">
          <thead><tr><th>Email</th><th>名稱</th><th></th></tr></thead>
          <tbody>
            {users.map((u) => {
              const isSelf = u.id === currentUser?.id;
              return (
                <tr key={u.id}>
                  <td>{u.email}{isSelf && ' (目前登入)'}</td>
                  <td>{u.name || '—'}</td>
                  <td style={{ textAlign: 'right' }}>
                    <button className="btn btn-secondary" style={{ marginRight: 8 }} onClick={() => resetPassword(u.id)}>重設密碼</button>
                    {isSelf ? (
                      <span className="muted" style={{ fontSize: 13 }}>無法刪除自己</span>
                    ) : (
                      <button className="btn btn-danger" onClick={() => handleDelete(u.id)}>刪除</button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
