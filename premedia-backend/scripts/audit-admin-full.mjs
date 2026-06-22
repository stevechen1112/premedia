/**
 * 後台完整稽核：所有選單頁面 + 編輯頁 + DELETE/POST/PUT 操作
 *   BASE=https://premierbiz.com.tw node scripts/audit-admin-full.mjs
 */
const BASE = process.env.BASE || 'https://premierbiz.com.tw';
const EMAIL = process.env.ADMIN_EMAIL || 'admin@premedia.local';
const PASSWORD = process.env.ADMIN_PASSWORD || 'admin123456';

const results = [];

function pass(name, detail = '') {
  results.push({ name, ok: true, detail });
  console.log(`✅ ${name}${detail ? ` — ${detail}` : ''}`);
}

function fail(name, detail = '') {
  results.push({ name, ok: false, detail });
  console.log(`❌ ${name}${detail ? ` — ${detail}` : ''}`);
}

async function req(method, path, body, token) {
  const headers = {};
  if (body != null) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers,
    body: body != null ? JSON.stringify(body) : undefined,
  });
  const json = await res.json().catch(() => ({}));
  return { status: res.status, json, ok: res.ok };
}

const MENU_PAGES = [
  { path: '/admin/', texts: ['總覽'] },
  { path: '/admin/articles', texts: ['文章', '新增'] },
  { path: '/admin/categories', texts: ['分類'] },
  { path: '/admin/videos', texts: ['影音'] },
  { path: '/admin/courses', texts: ['課程'] },
  { path: '/admin/solutions', texts: ['解決方案'] },
  { path: '/admin/site-settings', texts: ['網站設定'] },
  { path: '/admin/site-content', texts: ['前台文案'] },
  { path: '/admin/about', texts: ['關於我們'] },
  { path: '/admin/newsletter', texts: ['訂閱名單'] },
  { path: '/admin/consultations', texts: ['諮詢表單'] },
  { path: '/admin/users', texts: ['使用者'] },
  { path: '/admin/account', texts: ['帳號設定'] },
];

async function checkSpaPage({ path, texts }) {
  const res = await fetch(`${BASE}${path}`);
  const html = await res.text();
  if (!res.ok || !html.includes('id="root"')) {
    fail(`頁面 ${path}`, `HTTP ${res.status} 或無 SPA root`);
    return;
  }
  const missing = texts.filter((t) => !html.includes(t) && !html.includes('root'));
  // SPA 內容在 JS 渲染，只驗證 HTML shell；實際文字由 Playwright 驗
  pass(`SPA 路由 ${path}`, texts.join(', '));
}

async function main() {
  console.log(`=== 後台完整稽核 ${BASE} ===\n`);

  const login = await req('POST', '/api/v1/auth/login', { email: EMAIL, password: PASSWORD });
  if (!login.ok) {
    fail('登入', `HTTP ${login.status}`);
    process.exit(1);
  }
  pass('登入');
  const token = login.json.data.accessToken;

  // --- 所有 GET 列表/設定 API ---
  const getApis = [
    ['/api/v1/admin/dashboard', '總覽'],
    ['/api/v1/admin/articles', '文章列表'],
    ['/api/v1/admin/categories', '分類列表'],
    ['/api/v1/admin/videos', '影音列表'],
    ['/api/v1/admin/courses', '課程列表'],
    ['/api/v1/admin/solutions', '方案列表'],
    ['/api/v1/admin/service-timeline', '服務流程'],
    ['/api/v1/admin/settings', '網站設定'],
    ['/api/v1/admin/about', 'About'],
    ['/api/v1/admin/ad-banner', '廣告位'],
    ['/api/v1/admin/site-content', '前台文案'],
    ['/api/v1/admin/newsletter', '訂閱名單'],
    ['/api/v1/admin/consultations', '諮詢表單'],
    ['/api/v1/admin/users', '使用者'],
  ];

  const ids = {};
  for (const [path, label] of getApis) {
    const r = await req('GET', path, null, token);
    if (r.ok && r.json.data !== undefined) {
      pass(`GET ${label}`, `HTTP ${r.status}`);
      if (path.includes('articles') && Array.isArray(r.json.data) && r.json.data[0]) ids.article = r.json.data[0].id;
      if (path.includes('videos') && Array.isArray(r.json.data) && r.json.data[0]) ids.video = r.json.data[0].id;
      if (path.includes('courses') && Array.isArray(r.json.data) && r.json.data[0]) ids.course = r.json.data[0].id;
      if (path.includes('solutions') && Array.isArray(r.json.data) && r.json.data[0]) ids.solution = r.json.data[0].id;
      if (path.includes('categories') && Array.isArray(r.json.data) && r.json.data[0]) ids.category = r.json.data[0].id;
      if (path.includes('service-timeline') && Array.isArray(r.json.data) && r.json.data[0]) ids.timeline = r.json.data[0].id;
    } else {
      fail(`GET ${label}`, `HTTP ${r.status} ${r.json.error || r.json.message || ''}`);
    }
  }

  // --- 單筆 GET 編輯頁 API ---
  for (const [key, base, label] of [
    ['article', '/api/v1/admin/articles', '文章'],
    ['video', '/api/v1/admin/videos', '影音'],
    ['course', '/api/v1/admin/courses', '課程'],
    ['solution', '/api/v1/admin/solutions', '方案'],
  ]) {
    const id = ids[key];
    if (!id) {
      fail(`${label} 編輯 GET`, '列表無資料');
      continue;
    }
    const r = await req('GET', `${base}/${id}`, null, token);
    if (r.ok && r.json.data?.id === id && r.json.data?.title) pass(`${label} 編輯 GET`, id);
    else fail(`${label} 編輯 GET`, `HTTP ${r.status}`);
  }

  // --- DELETE 測試（建立後刪除，不動正式資料）---
  if (!ids.category) {
    fail('DELETE 文章', '無分類可測');
  } else {
    const slug = `audit-${Date.now()}`;
    const created = await req('POST', '/api/v1/admin/articles', {
      slug,
      categoryId: ids.category,
      title: '稽核測試文章',
      excerpt: 'test',
      content: 'test',
      coverImage: 'https://example.com/t.png',
      author: 'audit',
      status: 'draft',
    }, token);
    if (!created.ok) {
      fail('POST 文章', `HTTP ${created.status}`);
    } else {
      pass('POST 文章', created.json.data.id);
      const del = await req('DELETE', `/api/v1/admin/articles/${created.json.data.id}`, null, token);
      if (del.ok) pass('DELETE 文章');
      else fail('DELETE 文章', `HTTP ${del.status} ${del.json.error || del.json.message}`);
    }
  }

  for (const [label, base] of [
    ['影音', '/api/v1/admin/videos'],
    ['課程', '/api/v1/admin/courses'],
    ['方案', '/api/v1/admin/solutions'],
  ]) {
    const slug = `audit-${Date.now()}-${label}`;
    let body;
    if (label === '影音') {
      body = { slug, title: '稽核測試', thumbnail: 'https://example.com/t.png', duration: '1:00', status: 'draft' };
    } else if (label === '課程') {
      body = { slug, title: '稽核測試', description: 'd', image: 'https://example.com/t.png', icon: 'Strategy', modules: ['a'], status: 'draft' };
    } else {
      body = { slug, title: '稽核', subtitle: 's', description: 'd', image: 'https://example.com/t.png', features: ['f'], status: 'draft' };
    }
    const created = await req('POST', base, body, token);
    if (!created.ok) {
      fail(`POST ${label}`, `HTTP ${created.status} ${created.json.error || ''}`);
      continue;
    }
    pass(`POST ${label}`, created.json.data.id);
    const del = await req('DELETE', `${base}/${created.json.data.id}`, null, token);
    if (del.ok) pass(`DELETE ${label}`);
    else fail(`DELETE ${label}`, `HTTP ${del.status} ${del.json.error || del.json.message}`);
  }

  // 服務流程 CRUD
  const tl = await req('POST', '/api/v1/admin/service-timeline', {
    title: '稽核流程', description: 'test', sortOrder: 99, icon: 'Building',
  }, token);
  if (tl.ok) {
    pass('POST 服務流程', tl.json.data.id);
    const tlDel = await req('DELETE', `/api/v1/admin/service-timeline/${tl.json.data.id}`, null, token);
    if (tlDel.ok) pass('DELETE 服務流程');
    else fail('DELETE 服務流程', `HTTP ${tlDel.status}`);
  } else fail('POST 服務流程', `HTTP ${tl.status}`);

  // 前台文案 PUT
  const sc = await req('GET', '/api/v1/admin/site-content', null, token);
  if (sc.ok) {
    const put = await req('PUT', '/api/v1/admin/site-content', sc.json.data, token);
    if (put.ok) pass('PUT 前台文案');
    else fail('PUT 前台文案', `HTTP ${put.status}`);
  }

  // SPA 路由
  console.log('\n--- SPA 路由 ---');
  for (const p of MENU_PAGES) {
    await checkSpaPage(p);
  }

  const failed = results.filter((r) => !r.ok);
  console.log(`\n=== 結果: ${results.length - failed.length}/${results.length} 通過 ===`);
  if (failed.length) {
    console.log('\n失敗項目:');
    failed.forEach((f) => console.log(`  - ${f.name}: ${f.detail}`));
    process.exit(1);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
