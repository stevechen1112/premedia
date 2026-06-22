import { useState } from 'react';
import { api } from '../api';
import { useAuth } from '../auth';

export default function Account() {
  const { user } = useAuth();
  const [form, setForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (form.newPassword.length < 6) {
      setError('新密碼至少 6 字元');
      return;
    }
    if (form.newPassword !== form.confirmPassword) {
      setError('兩次輸入的新密碼不一致');
      return;
    }

    setLoading(true);
    try {
      await api.changePassword(form.currentPassword, form.newPassword);
      setMessage('密碼已更新');
      setForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="admin-header"><h2>帳號設定</h2></div>
      <div className="card" style={{ maxWidth: 480 }}>
        <p className="muted">登入帳號：{user?.email}</p>
        {error && <div className="error">{error}</div>}
        {message && <div className="error" style={{ background: '#dcfce7', color: '#166534' }}>{message}</div>}
        <form className="form-grid" onSubmit={handleSubmit}>
          <label>目前密碼<input type="password" value={form.currentPassword} onChange={(e) => setForm({ ...form, currentPassword: e.target.value })} required /></label>
          <label>新密碼<input type="password" value={form.newPassword} onChange={(e) => setForm({ ...form, newPassword: e.target.value })} required /></label>
          <label>確認新密碼<input type="password" value={form.confirmPassword} onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })} required /></label>
          <button className="btn btn-primary" type="submit" disabled={loading}>{loading ? '更新中...' : '更新密碼'}</button>
        </form>
      </div>
    </>
  );
}
