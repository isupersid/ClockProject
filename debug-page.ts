import { chromium } from '@playwright/test';

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();

  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  page.on('pageerror', err => console.error('PAGE ERROR:', err));

  await page.goto('http://localhost:5173');

  await page.waitForTimeout(5000);

  const html = await page.content();
  console.log('Page HTML:', html.substring(0, 1000));

  // Don't close - keep browser open for inspection
  await page.waitForTimeout(60000);
  await browser.close();
})();
