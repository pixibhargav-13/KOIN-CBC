const { chromium } = require('playwright');
const routes = process.argv.slice(3); const role = process.argv[2];
(async () => {
  const b = await chromium.launch();
  const page = await (await b.newContext({ viewport: { width: 1536, height: 864 } })).newPage();
  const errs = []; page.on('console', m => m.type() === 'error' && errs.push(m.text().slice(0, 160))); page.on('pageerror', e => errs.push('PAGEERR ' + e.message.slice(0, 160)));
  if (role !== 'none') { await page.goto('http://localhost:3000/login'); await page.getByText({ member: 'Member ·', leader: 'Chapter leader', admin: 'Council admin' }[role]).first().click(); await page.waitForURL(u => !u.pathname.startsWith('/login')); }
  for (const r of routes) {
    await page.goto('http://localhost:3000' + r); await page.waitForTimeout(900);
    const info = await page.evaluate(() => {
      const main = document.querySelector('main') || document.body;
      const t = (e) => (e.getAttribute('aria-label') || e.innerText || e.value || '').trim().replace(/\s+/g, ' ').slice(0, 40);
      return {
        h: [...main.querySelectorAll('h1,h2')].map(t).join(' | '),
        btn: [...main.querySelectorAll('button')].map(t).join(' | '),
        fld: [...main.querySelectorAll('label')].map(l => t(l).slice(0, 28) + (l.htmlFor ? '#' + l.htmlFor : '')).join(' | '),
        height: document.documentElement.scrollHeight,
      };
    });
    console.log('\n== ' + r + ' h=' + info.height + '\nH: ' + info.h + '\nB: ' + info.btn + '\nF: ' + info.fld);
  }
  console.log('\nERRORS', errs.length, [...new Set(errs)].slice(0, 8));
  await b.close();
})();
