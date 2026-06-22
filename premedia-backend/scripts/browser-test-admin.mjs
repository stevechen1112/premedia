import { chromium } from 'playwright';

const BASE = process.env.BASE || 'https://premierbiz.com.tw';
const EMAIL = process.env.ADMIN_EMAIL || 'admin@premedia.local';
const PASSWORD = process.env.ADMIN_PASSWORD || 'admin123456';

const pages = [
  { path: '/', mustInclude: ['總覽'] },
  { path: '/articles', mustInclude: ['文章', '新增'] },
  { path: '/categories', mustInclude: ['分類'] },
  { path: '/videos', mustInclude: ['影音'] },
  { path: '/courses', mustInclude: ['課程'] },
  { path: '/solutions', mustInclude: ['解決方案'] },
  { path: '/site-settings', mustInclude: ['網站設定'] },
  { path: '/site-content', mustInclude: ['前台文案'] },
  { path: '/about', mustInclude: ['關於我們'] },
  { path: '/newsletter', mustInclude: ['訂閱名單'] },
  { path: '/consultations', mustInclude: ['諮詢表單'] },
  { path: '/users', mustInclude: ['使用者'] },
  { path: '/account', mustInclude: ['帳號設定', '密碼'] },
];

const editPages = [
  { list: '/articles', link: 'a.btn.btn-secondary:has-text("編輯")', mustInclude: ['編輯文章', 'Slug'] },
  { list: '/videos', link: 'a.btn.btn-secondary:has-text("編輯")', mustInclude: ['編輯影音', 'Slug'] },
  { list: '/courses', link: 'a.btn.btn-secondary:has-text("編輯")', mustInclude: ['編輯課程', 'Slug'] },
  { list: '/solutions', link: 'a.btn.btn-secondary:has-text("編輯")', mustInclude: ['編輯方案', 'Slug'] },
];

async function login(page) {
  await page.goto(`${BASE}/admin/login`, { waitUntil: 'networkidle' });
  await page.fill('input[type="email"]', EMAIL);
  await page.fill('input[type="password"]', PASSWORD);
  await page.click('button[type="submit"]');
  await page.waitForTimeout(2000);
  if (page.url().includes('/login')) throw new Error('登入失敗');
}

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
const allApiErrors = [];

page.on('pageerror', (e) => allApiErrors.push(`JS: ${e}`));
page.on('response', (res) => {
  if (res.url().includes('/api/') && res.status() >= 400) {
    allApiErrors.push(`${res.status()} ${res.request().method()} ${res.url()}`);
  }
});

try {
  await login(page);
  console.log('✅ 登入成功\n--- 選單頁面 ---');

  for (const { path, mustInclude } of pages) {
    const before = allApiErrors.length;
    await page.goto(`${BASE}/admin${path}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1200);

    const main = await page.locator('.admin-main').innerText().catch(() => '');
    const rootEmpty = (await page.locator('#root').innerText()).trim().length < 5;
    const missing = mustInclude.filter((t) => !main.includes(t));
    const newErrors = allApiErrors.slice(before);

    if (rootEmpty || missing.length || newErrors.length) {
      console.log(`❌ ${path}`);
      if (rootEmpty) console.log('   #root 幾乎空白');
      if (missing.length) console.log(`   缺少: ${missing.join(', ')}`);
      if (newErrors.length) console.log(`   API: ${newErrors.join('; ')}`);
    } else {
      console.log(`✅ ${path}`);
    }
  }

  console.log('\n--- 編輯頁 ---');
  for (const { list, mustInclude } of editPages) {
    const before = allApiErrors.length;
    await page.goto(`${BASE}/admin${list}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(800);
    const editLink = page.locator('a.btn.btn-secondary:has-text("編輯")').first();
    const href = await editLink.getAttribute('href').catch(() => null);
    if (!href) {
      console.log(`❌ ${list} 編輯 — 列表無編輯連結`);
      continue;
    }
    await page.goto(`${BASE}/admin${href}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1500);
    const main = await page.locator('.admin-main').innerText({ timeout: 10000 }).catch(() => '');
    const missing = mustInclude.filter((t) => !main.includes(t));
    const newErrors = allApiErrors.slice(before);
    const label = list.slice(1);

    if (!main || missing.length || newErrors.length) {
      console.log(`❌ ${label} 編輯`);
      if (missing.length) console.log(`   缺少: ${missing.join(', ')}`);
      if (newErrors.length) console.log(`   API: ${newErrors.join('; ')}`);
      if (!main) console.log('   頁面無內容');
    } else {
      console.log(`✅ ${label} 編輯`);
    }
  }

  // 刪除按鈕：建立草稿後刪除（文章）
  console.log('\n--- 刪除操作（瀏覽器） ---');
  await page.goto(`${BASE}/admin/articles/new`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);
  const slug = `browser-del-${Date.now()}`;
  await page.fill('input[value=""]', '').catch(() => {});
  const inputs = page.locator('.form-grid input, .form-grid textarea');
  // 用 API 建立較可靠 — 改在列表頁測 delete 確認對話框不報錯
  await page.goto(`${BASE}/admin/articles`, { waitUntil: 'networkidle' });
  const deleteBtn = page.locator('button.btn-danger:has-text("刪除")').first();
  if (await deleteBtn.count()) {
    page.once('dialog', (d) => d.dismiss());
    const before = allApiErrors.length;
    await deleteBtn.click();
    await page.waitForTimeout(500);
    const newErrors = allApiErrors.slice(before).filter((e) => e.startsWith('400'));
    if (newErrors.length) console.log(`❌ 刪除按鈕觸發 API 400: ${newErrors.join('; ')}`);
    else console.log('✅ 刪除按鈕（取消確認）無 API 400');
  }

  if (allApiErrors.length) {
    console.log(`\n⚠️ 全程 API 錯誤 (${allApiErrors.length}):`);
    [...new Set(allApiErrors)].slice(0, 10).forEach((e) => console.log(`   ${e}`));
  }
} finally {
  await browser.close();
}
