/**
 * 後台瀏覽器完整稽核 — 逐一選單、新增/編輯頁、關鍵互動
 *   node scripts/browser-audit-full.mjs
 */
import { chromium } from 'playwright';
import { writeFileSync } from 'fs';

const BASE = process.env.BASE || 'https://premierbiz.com.tw';
const ADMIN = `${BASE}/admin`;
const EMAIL = process.env.ADMIN_EMAIL || 'admin@premedia.local';
const PASSWORD = process.env.ADMIN_PASSWORD || 'admin123456';

const results = [];

function pass(section, name, detail = '') {
  results.push({ section, name, ok: true, detail });
  console.log(`✅ [${section}] ${name}${detail ? ` — ${detail}` : ''}`);
}

function fail(section, name, detail = '') {
  results.push({ section, name, ok: false, detail });
  console.log(`❌ [${section}] ${name}${detail ? ` — ${detail}` : ''}`);
}

function warn(section, name, detail = '') {
  results.push({ section, name, ok: 'warn', detail });
  console.log(`⚠️ [${section}] ${name}${detail ? ` — ${detail}` : ''}`);
}

function resolveAdminUrl(href) {
  if (!href) return null;
  if (href.startsWith('http')) return href;
  if (href.startsWith('/admin')) return `${BASE}${href}`;
  if (href.startsWith('/')) return `${ADMIN}${href}`;
  return `${ADMIN}/${href}`;
}

async function login(page) {
  await page.goto(`${ADMIN}/login`, { waitUntil: 'networkidle' });
  await page.fill('input[type="email"]', EMAIL);
  await page.fill('input[type="password"]', PASSWORD);
  await page.click('button[type="submit"]');
  await page.waitForTimeout(2000);
  if (page.url().includes('/login')) throw new Error('登入失敗');
}

async function mainText(page) {
  return page.locator('.admin-main').innerText({ timeout: 10000 }).catch(() => '');
}

async function gotoAdmin(page, path) {
  const url = path.startsWith('http') ? path : `${ADMIN}${path.startsWith('/') ? path : `/${path}`}`;
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);
}

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
const apiErrors = [];

page.on('pageerror', (e) => apiErrors.push(`JS: ${e.message}`));
page.on('response', (res) => {
  if (res.url().includes('/api/') && res.status() >= 400) {
    apiErrors.push(`${res.status()} ${res.request().method()} ${res.url()}`);
  }
});

try {
  console.log(`=== 後台瀏覽器稽核 ${BASE} ===\n`);

  // --- 登入 ---
  const loginErrorsBefore = apiErrors.length;
  await login(page);
  if (apiErrors.length > loginErrorsBefore) {
    fail('登入', '登入流程', apiErrors.slice(loginErrorsBefore).join('; '));
  } else {
    pass('登入', 'admin@premedia.local 登入成功');
  }

  // --- 選單頁面 ---
  console.log('\n--- 選單頁面 ---');
  const menuChecks = [
    { path: '/', label: '總覽', must: ['總覽'], optional: ['文章', '諮詢'] },
    { path: '/articles', label: '文章', must: ['文章', '新增'], buttons: ['新增文章'] },
    { path: '/categories', label: '分類', must: ['分類', 'Slug'] },
    { path: '/videos', label: '影音', must: ['影音', '新增'] },
    { path: '/courses', label: '課程', must: ['課程', '新增'] },
    { path: '/solutions', label: '解決方案', must: ['解決方案', '新增'] },
    { path: '/site-settings', label: '網站設定', must: ['網站設定', 'Hero', '廣告'] },
    { path: '/site-content', label: '前台文案', must: ['前台文案', '儲存'] },
    { path: '/about', label: '關於我們', must: ['關於我們', '儲存'] },
    { path: '/newsletter', label: '訂閱名單', must: ['訂閱名單'] },
    { path: '/consultations', label: '諮詢表單', must: ['諮詢表單'] },
    { path: '/users', label: '使用者', must: ['使用者', '新增'] },
    { path: '/account', label: '帳號設定', must: ['帳號設定', '密碼'] },
  ];

  for (const item of menuChecks) {
    const before = apiErrors.length;
    await gotoAdmin(page, item.path);
    const text = await mainText(page);
    const rootEmpty = (await page.locator('#root').innerText()).trim().length < 5;
    const missing = item.must.filter((t) => !text.includes(t));
    const newErrors = apiErrors.slice(before);

    if (rootEmpty) {
      fail('選單', item.label, '#root 空白');
    } else if (missing.length) {
      fail('選單', item.label, `缺少: ${missing.join(', ')}`);
    } else if (newErrors.length) {
      fail('選單', item.label, newErrors.join('; '));
    } else {
      pass('選單', item.label, item.must.slice(0, 2).join('、'));
    }
  }

  // --- 新增頁 ---
  console.log('\n--- 新增頁 ---');
  const newPages = [
    { path: '/articles/new', label: '新增文章', must: ['新增文章', 'Slug', '分類', '內容'] },
    { path: '/videos/new', label: '新增影音', must: ['新增', 'Slug'] },
    { path: '/courses/new', label: '新增課程', must: ['新增', 'Slug'] },
    { path: '/solutions/new', label: '新增方案', must: ['新增', 'Slug'] },
  ];

  for (const item of newPages) {
    const before = apiErrors.length;
    await gotoAdmin(page, item.path);
    const text = await mainText(page);
    const missing = item.must.filter((t) => !text.includes(t));
    const newErrors = apiErrors.slice(before);
    if (missing.length || newErrors.length) {
      fail('新增', item.label, missing.length ? `缺少: ${missing.join(', ')}` : newErrors.join('; '));
    } else {
      pass('新增', item.label);
    }
  }

  // --- 文章：分類下拉 + 工具列 ---
  console.log('\n--- 文章編輯器 ---');
  await gotoAdmin(page, '/articles/new');
  const categorySelect = page.locator('select').first();
  const catDisabled = await categorySelect.isDisabled();
  const catOptions = await categorySelect.locator('option').allTextContents();
  if (catDisabled) {
    fail('文章', '分類下拉', `disabled，選項: ${catOptions.join(' | ')}`);
  } else if (catOptions.length <= 1) {
    fail('文章', '分類下拉', `僅 ${catOptions.length} 個選項`);
  } else {
    pass('文章', '分類下拉', `${catOptions.length - 1} 個分類可選`);
  }

  const toolbarBtns = await page.locator('.markdown-toolbar-btn').count();
  if (toolbarBtns >= 10) {
    pass('文章', 'Markdown 工具列', `${toolbarBtns} 個按鈕`);
  } else {
    fail('文章', 'Markdown 工具列', `僅 ${toolbarBtns} 個按鈕`);
  }

  await page.locator('.markdown-toolbar-btn').first().click();
  await page.locator('textarea.markdown-textarea').fill('測試文字');
  await page.locator('.markdown-toolbar-btn').first().click();
  const content = await page.locator('textarea.markdown-textarea').inputValue();
  if (content.includes('**')) {
    pass('文章', '工具列粗體', '可插入格式');
  } else {
    warn('文章', '工具列粗體', '選取後按鈕可能需手動選文字');
  }

  await page.locator('button:has-text("預覽")').click();
  const previewVisible = await page.locator('.markdown-preview').isVisible();
  if (previewVisible) pass('文章', 'Markdown 預覽');
  else fail('文章', 'Markdown 預覽', '預覽區未顯示');

  // --- 編輯頁（從列表進入）---
  console.log('\n--- 編輯頁 ---');
  const editModules = [
    { list: '/articles', label: '文章', must: ['編輯文章', 'Slug', '分類'] },
    { list: '/videos', label: '影音', must: ['編輯', 'Slug'] },
    { list: '/courses', label: '課程', must: ['編輯', 'Slug'] },
    { list: '/solutions', label: '解決方案', must: ['編輯', 'Slug'] },
  ];

  for (const mod of editModules) {
    const before = apiErrors.length;
    await gotoAdmin(page, mod.list);
    const editLink = page.locator('a.btn.btn-secondary:has-text("編輯")').first();
    const href = await editLink.getAttribute('href').catch(() => null);
    const url = resolveAdminUrl(href);
    if (!url) {
      fail('編輯', mod.label, '列表無編輯連結');
      continue;
    }
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1500);
    const text = await mainText(page);
    const missing = mod.must.filter((t) => !text.includes(t));
    const newErrors = apiErrors.slice(before);
    if (!text.trim()) {
      fail('編輯', mod.label, '頁面無內容');
    } else if (missing.length) {
      fail('編輯', mod.label, `缺少: ${missing.join(', ')}`);
    } else if (newErrors.length) {
      fail('編輯', mod.label, newErrors.join('; '));
    } else {
      pass('編輯', mod.label, url.replace(BASE, ''));
    }
  }

  // --- 分類 CRUD UI ---
  console.log('\n--- 分類管理 ---');
  await gotoAdmin(page, '/categories');
  const catRows = await page.locator('.table tbody tr').count();
  if (catRows >= 1) pass('分類', '列表', `${catRows} 筆`);
  else fail('分類', '列表', '無資料列');

  // --- 刪除確認不 400 ---
  console.log('\n--- 刪除操作 ---');
  await gotoAdmin(page, '/articles');
  const deleteBtn = page.locator('button.btn-danger:has-text("刪除")').first();
  if (await deleteBtn.count()) {
    page.once('dialog', (d) => d.dismiss());
    const before = apiErrors.length;
    await deleteBtn.click();
    await page.waitForTimeout(500);
    const bad = apiErrors.slice(before).filter((e) => e.startsWith('400'));
    if (bad.length) fail('刪除', '取消確認', bad.join('; '));
    else pass('刪除', '取消確認', '無 400 錯誤');
  } else {
    warn('刪除', '文章列表', '無刪除按鈕可測');
  }

  // --- 前台文案分區 ---
  console.log('\n--- 前台文案 ---');
  await gotoAdmin(page, '/site-content');
  const sections = await page.locator('.card h3, .card legend, fieldset legend').allTextContents();
  if (sections.length >= 3) pass('前台文案', '編輯分區', `${sections.length} 個區塊`);
  else warn('前台文案', '編輯分區', `僅 ${sections.length} 個區塊`);

  // --- 使用者 ---
  console.log('\n--- 使用者 ---');
  await gotoAdmin(page, '/users');
  const userRows = await page.locator('.table tbody tr').count();
  const hasAddForm = (await page.locator('input[type="email"]').count()) >= 1;
  if (userRows >= 1 && hasAddForm) pass('使用者', '列表與新增表單', `${userRows} 位`);
  else fail('使用者', '列表或表單', `rows=${userRows} form=${hasAddForm}`);

  // --- 側欄 ---
  console.log('\n--- 側欄 ---');
  await gotoAdmin(page, '/');
  const navCount = await page.locator('.admin-nav a').count();
  const extLink = page.locator('a:has-text("前往前台")');
  if (navCount === 13) pass('側欄', '導覽連結', '13 項');
  else fail('側欄', '導覽連結', `僅 ${navCount} 項`);
  if (await extLink.count()) pass('側欄', '前往前台');
  else fail('側欄', '前往前台', '連結不存在');

  // --- API 錯誤彙整 ---
  if (apiErrors.length) {
    console.log(`\n⚠️ 全程 API/JS 錯誤 (${[...new Set(apiErrors)].length} 種):`);
    [...new Set(apiErrors)].slice(0, 15).forEach((e) => console.log(`   ${e}`));
  }

  const failed = results.filter((r) => r.ok === false);
  const warned = results.filter((r) => r.ok === 'warn');
  const passed = results.filter((r) => r.ok === true);
  console.log(`\n=== 結果: ✅ ${passed.length}  ⚠️ ${warned.length}  ❌ ${failed.length} ===`);

  if (failed.length) {
    console.log('\n失敗項目:');
    failed.forEach((f) => console.log(`  - [${f.section}] ${f.name}: ${f.detail}`));
  }

  writeFileSync(
    new URL('./browser-audit-report.json', import.meta.url),
    JSON.stringify({ base: BASE, at: new Date().toISOString(), results, apiErrors: [...new Set(apiErrors)] }, null, 2),
  );

  process.exit(failed.length ? 1 : 0);
} catch (err) {
  console.error('稽核中斷:', err);
  process.exit(1);
} finally {
  await browser.close();
}
