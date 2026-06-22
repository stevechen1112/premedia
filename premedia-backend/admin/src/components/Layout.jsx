import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth';
import { PUBLIC_SITE_URL } from '../lib/labels';

const links = [
  { to: '/', label: '總覽', end: true },
  { to: '/articles', label: '文章' },
  { to: '/categories', label: '分類' },
  { to: '/videos', label: '影音' },
  { to: '/courses', label: '課程' },
  { to: '/solutions', label: '解決方案' },
  { to: '/site-settings', label: '網站設定' },
  { to: '/site-content', label: '前台文案' },
  { to: '/about', label: '關於我們' },
  { to: '/newsletter', label: '訂閱名單' },
  { to: '/consultations', label: '諮詢表單' },
  { to: '/users', label: '使用者' },
  { to: '/account', label: '帳號設定' },
];

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <h1>PRE<span>MEDIA</span> Admin</h1>
        <nav className="admin-nav">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end}>
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div style={{ marginTop: 32, fontSize: 12, opacity: 0.7 }}>
          {user?.email}
          <a
            href={PUBLIC_SITE_URL}
            target="_blank"
            rel="noreferrer"
            className="btn btn-secondary"
            style={{ display: 'block', marginTop: 8, width: '100%', textAlign: 'center' }}
          >
            前往前台
          </a>
          <button
            className="btn btn-secondary"
            style={{ display: 'block', marginTop: 8, width: '100%' }}
            onClick={() => {
              logout();
              navigate('/login');
            }}
          >
            登出
          </button>
        </div>
      </aside>
      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
}
