const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const errs = [];
  const page = await (await b.newContext({ viewport: { width: 1536, height: 864 } })).newPage();
  page.on('pageerror', e => errs.push(e.message.slice(0,150))); page.on('console', m => m.type()==='error' && !/instant/.test(m.text()) && errs.push(m.text().slice(0,150)));
  const login = async (w) => { await page.goto('http://localhost:3000/login'); await page.evaluate(() => localStorage.removeItem('koin.session')); await page.goto('http://localhost:3000/login'); await page.getByText(w).first().click(); await page.waitForURL(u => !u.pathname.startsWith('/login')); };
  await login('Member ·'); await page.goto('http://localhost:3000/portal/card'); await page.waitForTimeout(1200); await page.screenshot({ path: 'out/card-member.png' });
  await login('Chapter leader'); await page.goto('http://localhost:3000/chapter/cards'); await page.waitForTimeout(1200);
  await page.getByRole('button', { name: /^Scan / }).click(); await page.waitForTimeout(700); await page.screenshot({ path: 'out/card-scan.png', fullPage: true });
  await page.waitForTimeout(1600); await page.getByRole('button', { name: /Scan the next/ }).scrollIntoViewIfNeeded(); await page.screenshot({ path: 'out/card-done.png' });
  console.log('errors', errs); await b.close();
})();
