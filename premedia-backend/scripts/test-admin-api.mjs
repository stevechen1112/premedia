/**
 * Admin API smoke test — run against production or local:
 *   API_BASE=https://premierbiz.com.tw node scripts/test-admin-api.mjs
 */
const API_BASE = process.env.API_BASE || 'http://localhost:3000';
const EMAIL = process.env.ADMIN_EMAIL || 'admin@premedia.local';
const PASSWORD = process.env.ADMIN_PASSWORD || 'admin123456';

const results = [];

async function req(method, path, body, token) {
  const headers = {};
  if (body) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  const json = await res.json().catch(() => ({}));
  return { status: res.status, json, ok: res.ok };
}

function pass(name, detail = '') {
  results.push({ name, ok: true, detail });
  console.log(`✅ ${name}${detail ? ` — ${detail}` : ''}`);
}

function fail(name, detail = '') {
  results.push({ name, ok: false, detail });
  console.log(`❌ ${name}${detail ? ` — ${detail}` : ''}`);
}

async function main() {
  console.log(`Testing admin API at ${API_BASE}\n`);

  const login = await req('POST', '/api/v1/auth/login', { email: EMAIL, password: PASSWORD });
  if (!login.ok) {
    fail('登入', `HTTP ${login.status}`);
    process.exit(1);
  }
  pass('登入');
  const token = login.json.data.accessToken;

  const tests = [
    ['GET', '/api/v1/admin/dashboard', null, '總覽 dashboard'],
    ['GET', '/api/v1/admin/articles', null, '文章列表'],
    ['GET', '/api/v1/admin/categories', null, '分類列表'],
    ['GET', '/api/v1/admin/videos', null, '影音列表'],
    ['GET', '/api/v1/admin/courses', null, '課程列表'],
    ['GET', '/api/v1/admin/solutions', null, '解決方案列表'],
    ['GET', '/api/v1/admin/newsletter', null, '訂閱名單'],
    ['GET', '/api/v1/admin/consultations', null, '諮詢表單'],
    ['GET', '/api/v1/admin/service-timeline', null, '服務流程'],
    ['GET', '/api/v1/admin/settings', null, '網站設定'],
    ['GET', '/api/v1/admin/about', null, '關於我們'],
    ['GET', '/api/v1/admin/ad-banner', null, '廣告位'],
    ['GET', '/api/v1/admin/users', null, '使用者列表'],
  ];

  const ids = {};

  for (const [method, path, body, label] of tests) {
    const r = await req(method, path, body, token);
    if (r.ok && r.json.data !== undefined) {
      pass(label, `HTTP ${r.status}`);
      if (path.includes('/articles') && Array.isArray(r.json.data) && r.json.data[0]) ids.article = r.json.data[0].id;
      if (path.includes('/videos') && Array.isArray(r.json.data) && r.json.data[0]) ids.video = r.json.data[0].id;
      if (path.includes('/courses') && Array.isArray(r.json.data) && r.json.data[0]) ids.course = r.json.data[0].id;
      if (path.includes('/solutions') && Array.isArray(r.json.data) && r.json.data[0]) ids.solution = r.json.data[0].id;
      if (path.includes('/categories') && Array.isArray(r.json.data) && r.json.data[0]) ids.category = r.json.data[0].id;
    } else {
      fail(label, `HTTP ${r.status} ${r.json.error || r.json.message || ''}`);
    }
  }

  const detailTests = [
    ['article', '/api/v1/admin/articles', ids.article],
    ['video', '/api/v1/admin/videos', ids.video],
    ['course', '/api/v1/admin/courses', ids.course],
    ['solution', '/api/v1/admin/solutions', ids.solution],
  ];

  for (const [label, base, id] of detailTests) {
    if (!id) {
      fail(`${label} 單筆 GET`, '列表無資料可測');
      continue;
    }
    const r = await req('GET', `${base}/${id}`, null, token);
    if (r.ok && r.json.data?.id === id) pass(`${label} 單筆 GET`, id);
    else fail(`${label} 單筆 GET`, `HTTP ${r.status} id=${id}`);
  }

  if (ids.category) {
    const slug = `delete-test-${Date.now()}`;
    const created = await req('POST', '/api/v1/admin/articles', {
      slug,
      categoryId: ids.category,
      title: 'DELETE test',
      excerpt: 'test',
      content: 'test',
      coverImage: 'https://example.com/test.png',
      author: 'test',
      status: 'draft',
    }, token);
    if (created.ok && created.json.data?.id) {
      const del = await req('DELETE', `/api/v1/admin/articles/${created.json.data.id}`, null, token);
      if (del.ok) pass('文章 DELETE', created.json.data.id);
      else fail('文章 DELETE', `HTTP ${del.status} ${del.json.error || del.json.message || ''}`);
    } else {
      fail('文章 DELETE', '無法建立測試文章');
    }
  }

  const pages = [
    '/admin/',
    '/admin/articles',
    '/admin/categories',
    '/admin/videos',
    '/admin/courses',
    '/admin/solutions',
    '/admin/site-settings',
    '/admin/about',
    '/admin/newsletter',
    '/admin/consultations',
    '/admin/users',
    '/admin/account',
  ];

  console.log('\n--- Admin SPA HTML routes ---');
  for (const path of pages) {
    const res = await fetch(`${API_BASE}${path}`);
    const html = await res.text();
    const hasRoot = html.includes('id="root"') && html.includes('/admin/assets/');
    if (res.ok && hasRoot) pass(`SPA ${path}`, 'index.html OK');
    else fail(`SPA ${path}`, `HTTP ${res.status}`);
  }

  if (ids.video) {
    const editPath = `/admin/videos/${ids.video}`;
    const res = await fetch(`${API_BASE}${editPath}`);
    const html = await res.text();
    if (res.ok && html.includes('id="root"')) pass(`SPA ${editPath}`, 'edit route OK');
    else fail(`SPA ${editPath}`, `HTTP ${res.status}`);
  }

  const failed = results.filter((r) => !r.ok);
  console.log(`\n=== 結果: ${results.length - failed.length}/${results.length} 通過 ===`);
  if (failed.length) process.exit(1);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
