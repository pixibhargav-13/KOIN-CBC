// End-to-end check: opens every route as the right role, records console/page errors and bad
// links, then clicks every button on the page (fresh load each time) and reports any button
// whose click changes nothing (no DOM change, navigation, print, download or clipboard write).
const { chromium } = require("playwright");
const BASE = "http://localhost:3000";
const routes = {
  none: ["/", "/about", "/chapters", "/chapters/pinnacle", "/chapters/zenith", "/members", "/members/riya-shah", "/events", "/visit", "/apply", "/login", "/signup"],
  member: ["/portal", "/portal/referrals", "/portal/closed-business", "/portal/one-to-ones", "/portal/guests", "/portal/meetings", "/portal/directory", "/portal/asks", "/portal/events", "/portal/learning", "/portal/score", "/portal/billing", "/portal/profile"],
  leader: ["/chapter", "/chapter/meeting", "/chapter/register", "/chapter/announcements", "/chapter/applications", "/chapter/members", "/chapter/guests", "/chapter/finance", "/chapter/reports"],
  admin: ["/admin", "/admin/chapters", "/admin/users", "/admin/analytics", "/admin/categories", "/admin/score-rules", "/admin/fees", "/admin/content", "/admin/audit"],
};
const who = { member: "Member ·", leader: "Chapter leader", admin: "Council admin" };

(async () => {
  const browser = await chromium.launch();
  const problems = [], links = new Set();
  let pages = 0, buttons = 0;
  for (const [role, list] of Object.entries(routes)) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, permissions: ["clipboard-read", "clipboard-write"] });
    await ctx.addInitScript(() => {
      window.__fx = 0;
      window.print = () => { window.__fx++; };
      window.open = () => { window.__fx++; return null; };
      const w = navigator.clipboard?.writeText?.bind(navigator.clipboard);
      if (w) navigator.clipboard.writeText = (t) => { window.__fx++; return w(t).catch(() => {}); };
      const c = URL.createObjectURL; URL.createObjectURL = (b) => { window.__fx++; return c(b); };
    });
    const page = await ctx.newPage();
    let where = "";
    page.on("pageerror", (e) => problems.push(`${where} PAGE ERROR ${e.message.slice(0, 140)}`));
    page.on("console", (m) => { if (m.type() === "error" && !/instant navigation|Download the React DevTools/.test(m.text())) problems.push(`${where} console: ${m.text().slice(0, 140)}`); });
    page.on("response", (r) => { if (r.status() >= 400 && !r.url().includes("__card")) problems.push(`${where} HTTP ${r.status()} ${r.url().replace(BASE, "")}`); });
    if (role !== "none") {
      await page.goto(BASE + "/login"); await page.getByText(who[role]).first().click();
      await page.waitForURL((u) => !u.pathname.startsWith("/login"));
    }
    for (const r of list) {
      where = `[${role}] ${r}`;
      await page.goto(BASE + r); await page.waitForTimeout(700); pages++;
      if (!page.url().includes(r === "/" ? BASE : r)) problems.push(`${where} redirected to ${page.url()}`);
      for (const h of await page.$$eval("a[href]", (as) => as.map((a) => a.getAttribute("href")))) if (h.startsWith("/")) links.add(h.split("#")[0].split("?")[0] || "/");
      const scope = role === "none" ? "body" : "main";
      const n = await page.locator(`${scope} button:visible:enabled`).count();
      for (let i = 0; i < n; i++) {
        await page.goto(BASE + r); await page.waitForTimeout(450);
        const b = page.locator(`${scope} button:visible:enabled`).nth(i);
        if (!(await b.count())) continue;
        const label = ((await b.getAttribute("aria-label")) || (await b.innerText()) || "").replace(/\s+/g, " ").slice(0, 50);
        const type = await b.getAttribute("type");
        await page.evaluate(() => { window.__mut = 0; new MutationObserver((m) => { window.__mut += m.length; }).observe(document.body, { subtree: true, childList: true, attributes: true, characterData: true }); });
        const before = page.url();
        try { await b.click({ timeout: 3000 }); } catch (e) { problems.push(`${where} button "${label}" could not be clicked: ${e.message.split("\n")[0].slice(0, 80)}`); continue; }
        await page.waitForTimeout(350);
        buttons++;
        const changed = page.url() !== before || (await page.evaluate(() => window.__mut + window.__fx).catch(() => 1)) > 0;
        if (!changed) problems.push(`${where} button "${label}" (${type}) did nothing`);
      }
    }
    await ctx.close();
  }
  // every internal link must resolve
  const ctx = await browser.newContext(); const page = await ctx.newPage();
  for (const l of links) { const res = await page.request.get(BASE + l); if (res.status() >= 400) problems.push(`LINK ${l} -> HTTP ${res.status()}`); }
  await browser.close();
  console.log(`pages ${pages}, buttons clicked ${buttons}, internal links checked ${links.size}`);
  console.log("PROBLEMS", problems.length);
  for (const p of [...new Set(problems)]) console.log(" -", p);
})();
