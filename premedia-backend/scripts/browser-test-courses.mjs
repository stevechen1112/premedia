import { chromium } from 'playwright';

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
page.on('response', (res) => {
  if (res.url().includes('/api/') && res.status() >= 400) {
    errors.push(`API ${res.status()} ${res.url()}`);
  }
});

await page.goto('https://premierbiz.com.tw/admin/login', { waitUntil: 'networkidle' });
await page.fill('input[type="email"]', 'admin@premedia.local');
await page.fill('input[type="password"]', 'admin123456');
await page.click('button[type="submit"]');
await page.waitForURL(/\/admin\/?$|\/admin\/[^l]/, { timeout: 15000 }).catch(() => {});

await page.goto('https://premierbiz.com.tw/admin/courses', { waitUntil: 'networkidle' });
await page.waitForTimeout(1500);

const mainText = await page.locator('.admin-main').innerText().catch(() => '(no .admin-main)');
console.log('--- main content ---');
console.log(mainText.slice(0, 600));
console.log('--- errors ---', errors);

await browser.close();
