import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';
import { PUBLIC_SITE_URL } from '../lib/labels';

export default function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.getDashboard()
      .then((res) => setStats(res.data))
      .catch(() => setStats({ error: true }));
  }, []);

  if (!stats) return <p className="muted">載入中...</p>;
  if (stats.error) {
    return (
      <div className="card">
        <div className="error">無法載入總覽資料，請重新整理或確認已登入。</div>
      </div>
    );
  }

  const cards = [
    { label: '文章總數', value: stats.articles, hint: `${stats.draftArticles} 草稿${stats.scheduledArticles ? ` · ${stats.scheduledArticles} 排程` : ''}` },
    { label: '已發布文章', value: stats.publishedArticles },
    { label: '影音', value: stats.videos, hint: stats.scheduledVideos ? `${stats.scheduledVideos} 排程` : '' },
    { label: '課程', value: stats.courses },
    { label: '解決方案', value: stats.solutions },
    { label: '訂閱者', value: stats.subscribers },
    { label: '新諮詢', value: stats.consultationsNew, hint: `共 ${stats.consultationsTotal} 件` },
    { label: '分類', value: stats.categories },
  ];

  return (
    <>
      <div className="admin-header">
        <h2>總覽</h2>
        <a href={PUBLIC_SITE_URL} target="_blank" rel="noreferrer" className="btn btn-secondary">
          前往前台
        </a>
      </div>

      <div className="stats-grid">
        {cards.map((c) => (
          <div key={c.label} className="stat-card">
            <strong>{c.value}</strong>
            <span>{c.label}</span>
            {c.hint && <span style={{ display: 'block', marginTop: 4, fontSize: 12 }}>{c.hint}</span>}
          </div>
        ))}
      </div>

      <div className="card">
        <p className="muted">快速連結</p>
        <ul style={{ lineHeight: 2 }}>
          <li><Link to="/articles">管理文章</Link> — Markdown、草稿/發布、SEO</li>
          <li><Link to="/categories">管理分類</Link> — 可啟用/停用</li>
          <li><Link to="/videos">管理影音</Link></li>
          <li><Link to="/courses">管理課程</Link></li>
          <li><Link to="/solutions">管理解決方案</Link></li>
          <li><Link to="/site-settings">網站設定</Link> — 課程 Hero、服務流程</li>
          <li><Link to="/about">關於我們</Link></li>
          <li><Link to="/newsletter">訂閱名單</Link></li>
          <li><Link to="/consultations">諮詢表單</Link>{stats.consultationsNew > 0 && ` (${stats.consultationsNew} 待處理)`}</li>
          <li><Link to="/users">使用者管理</Link></li>
          <li><Link to="/account">帳號設定</Link></li>
        </ul>
      </div>
    </>
  );
}
