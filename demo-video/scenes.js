// The walkthrough, scene by scene. Each id matches a narration line in script.json.
// `prep` runs off camera; `run` is recorded. S.frac(f) waits until fraction f of the narration.

const card = (kicker, title, sub, tiles = []) => `<!doctype html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0}body{height:100vh;background:#071B3D;color:#fff;font-family:"Segoe UI",system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:26px;overflow:hidden}
body:before{content:"";position:absolute;width:980px;height:980px;border-radius:50%;border:1px solid rgba(233,197,102,.16);transform:scale(.6);opacity:0;transition:all 1.6s cubic-bezier(.2,.7,.2,1)}
body.go:before{transform:scale(1);opacity:1}
.k{font-size:17px;letter-spacing:.28em;text-transform:uppercase;color:#E9C566;font-weight:600}
h1{font-family:"Segoe UI Black","Segoe UI",sans-serif;font-weight:900;font-size:${tiles.length ? 104 : 84}px;letter-spacing:-2px;line-height:1}
h1 span{color:#9FB0C9;font-size:.42em;letter-spacing:.02em;margin-left:14px}
p{font-size:25px;color:#C6D1E3;max-width:900px;text-align:center;line-height:1.45}
.a{opacity:0;transform:translateY(22px);transition:opacity .7s ease,transform .7s cubic-bezier(.2,.7,.2,1)}
.go .a{opacity:1;transform:none}.go .d1{transition-delay:.18s}.go .d2{transition-delay:.36s}
.tiles{display:flex;gap:18px;margin-top:22px}
.t{width:250px;padding:22px 22px 24px;border-radius:16px;background:#12356E;border:1px solid rgba(255,255,255,.1);opacity:0;transform:translateY(26px) scale(.96);transition:all .6s cubic-bezier(.2,.7,.2,1)}
.t.on{opacity:1;transform:none}.t b{display:block;font-size:21px;margin-bottom:6px}.t i{font-style:normal;font-size:15px;color:#C6D1E3;line-height:1.4;display:block}
.t u{display:flex;width:36px;height:36px;border-radius:50%;background:#E9C566;color:#071B3D;font-weight:800;align-items:center;justify-content:center;text-decoration:none;margin-bottom:14px;font-size:16px}
</style></head><body>
<div class="k a">${kicker}</div><h1 class="a d1">${title}</h1>${sub ? `<p class="a d2">${sub}</p>` : ""}
${tiles.length ? `<div class="tiles">${tiles.map((t, i) => `<div class="t"><u>${i + 1}</u><b>${t[0]}</b><i>${t[1]}</i></div>`).join("")}</div>` : ""}
</body></html>`;

const showCard = (html) => async (S) => {
  await S.page.unroute("**/__card").catch(() => {});
  await S.page.route("**/__card", (r) => r.fulfill({ contentType: "text/html; charset=utf-8", body: html }));
  await S.page.goto(S.BASE + "/__card");
  await S.page.evaluate(() => document.getElementById("__cur")?.remove());
};
const go = (S) => S.page.evaluate(() => document.body.classList.add("go"));
const tileOn = (S, i) => S.page.evaluate((i) => document.querySelectorAll(".t")[i]?.classList.add("on"), i);

const sectionCard = (id, n, title, sub) => ({
  id, fixed: 2.7, section: true, transition: "slideleft",
  prep: showCard(card(`Part ${n} of 4`, title, sub)),
  run: async (S) => { await S.sleep(120); await go(S); },
});

const side = (S, label) => S.page.locator("aside a, nav a").filter({ hasText: new RegExp("^\\s*" + label.replace(/[&]/g, "\\&") + "(\\s*\\d+)?\\s*$") }).first();
const nav = async (S, label) => { await S.clearNotes(); await S.click(side(S, label), 380); await S.sleep(480); };
const signInAs = async (S, who) => {
  await S.goto("/login");
  await S.page.evaluate(() => { localStorage.removeItem("koin.session"); });
  await S.goto("/login");
  await S.page.getByText(who).first().click();
  await S.page.waitForURL((u) => !u.pathname.startsWith("/login"));
  await S.page.waitForTimeout(900);
  await S.page.mouse.move(900, 520);
};
const H = (S) => S.page.evaluate(() => document.documentElement.scrollHeight - innerHeight);

const btn = (S, name, exact = false) => S.page.getByRole("button", { name, exact }).first();
const head = (S, name) => S.page.getByRole("heading", { name }).first();
const W = "Website", P = "Member portal", C = "Chapter console", K = "Council console";

module.exports = [
  {
    id: "01-intro", transition: "fade",
    prep: showCard(card("Culture &amp; Business Council", "KOIN<span>CBC</span>", "One platform for the whole council", [
      ["Website", "Find a chapter, visit, apply"], ["Member portal", "Referrals, one-to-ones, score"],
      ["Chapter console", "Run the weekly meeting"], ["Council console", "Every chapter, one view"]])),
    run: async (S) => { await S.sleep(120); await go(S); for (const [i, f] of [0.42, 0.56, 0.7, 0.84].entries()) { await S.frac(f); await tileOn(S, i); } },
  },
  {
    id: "01b-flow", transition: "fade", tail: 0.9,
    prep: showCard(require("./flow")),
    run: async (S) => {
      await S.sleep(120); await go(S);
      // each step lights up as the narration reaches it
      for (const [i, f] of [0.1, 0.27, 0.36, 0.58, 0.72, 0.84].entries()) { await S.frac(f); await S.page.evaluate((i) => window.step(i), i); }
    },
  },
  {
    id: "02-home", label: `${W} · Home`, transition: "slideleft",
    prep: async (S) => { await S.goto("/"); await S.page.mouse.move(980, 470); },
    run: async (S) => {
      await S.try("hero", () => S.note("h1", "The promise: trust first, business follows"));
      await S.frac(0.3); await S.clearNotes();
      const h = await H(S);
      await S.scrollTo(h * 0.11, 1300);
      await S.frac(0.52); await S.try("habit", () => S.note(S.page.getByRole("heading", { name: "One seat per profession" }), "No competitor sits in your chapter"));
      await S.frac(0.78); await S.clearNotes(); await S.scrollTo(h * 0.36, 1500);
    },
  },
  {
    id: "03-chapters", label: `${W} · Find a chapter`,
    prep: async (S) => { await S.goto("/chapters"); await S.scrollToEl("#finder-profession", 240, 10); await S.page.mouse.move(900, 300); },
    run: async (S) => {
      await S.try("pick", async () => {
        await S.select("#finder-profession", "Chartered accountant");
        await S.note([300, 300, 940, 330], "Each chapter answers: seat open, or waitlist", 900);
        await S.frac(0.75); await S.clearNotes();
        await S.click(S.page.getByRole("link", { name: /Book a guest visit/ }).first(), 450);
        await S.sleep(900);
      });
    },
  },
  {
    id: "05-signup", label: `${W} · Create an account`,
    prep: async (S) => { await S.goto("/signup"); await S.page.evaluate(() => { localStorage.removeItem("koin.session"); localStorage.removeItem("koin.users"); }); await S.goto("/signup"); await S.page.mouse.move(700, 300); },
    run: async (S) => {
      await S.fill("#su-name", "Arjun Mehta"); await S.fill("#su-phone", "9811122233");
      await S.fill("#su-email", "arjun@mehtalogistics.in"); await S.fill("#su-password", "Chapter#2027");
      await S.click(btn(S, "Continue"), 300);
      await S.fill("#su-business", "Mehta Logistics"); await S.select("#su-category", "Chartered accountant");
      await S.click(btn(S, "Continue"), 300);
      await S.try("seat", () => S.note(S.page.locator("fieldset"), "Live seat check for your profession", 1300));
      await S.clearNotes();
      await S.click("#su-agree", 300); await S.click(btn(S, "Create my account"), 300);
      await S.sleep(1100);
    },
  },
  {
    id: "05b-qr", label: `${W} · Your QR code`,
    run: async (S) => {
      await S.try("qr", async () => {
        const box = S.page.getByText("Your KOIN QR code is ready").locator("xpath=ancestor::div[contains(@class,'rounded-xl')][1]");
        await S.zoom(box, 1.45, 0.7);
        await S.note(box, "Made by KOIN, unique to this member", 1900);
        await S.clearNotes(); await S.zoomOut(0.5);
      });
    },
  },
  {
    id: "06-login", label: `${W} · Sign in`,
    prep: async (S) => { await S.goto("/login"); await S.page.evaluate(() => localStorage.removeItem("koin.session")); await S.goto("/login"); await S.page.mouse.move(700, 250); },
    run: async (S) => {
      await S.fill("#login-phone", "9800000001");
      await S.click(btn(S, "Send code"), 300);
      await S.click(btn(S, "123456"), 350);
      await S.try("roles", () => S.note(S.page.locator("button", { hasText: "Member ·" }).locator(".."), "Member, chapter leader or council admin", 1000));
      await S.clearNotes();
      await S.click(btn(S, "Verify and sign in"), 350);
      await S.page.waitForURL("**/portal", { timeout: 8000 }).catch(() => {});
      await S.sleep(900);
    },
  },

  {
    id: "07-dashboard", label: `${P} · Dashboard`, transition: "slideleft",
    prep: async (S) => { await signInAs(S, "Member ·"); },
    run: async (S) => {
      await S.try("score", () => S.note(S.page.getByText("See how it is calculated").locator("xpath=ancestor::*[contains(@class,'card')][1]"), "KOIN Score: one number out of 100", 1100));
      await S.try("meeting", () => S.note(S.page.getByText("Next meeting").first().locator("xpath=ancestor::*[contains(@class,'rounded')][1]"), "Confirm or send a substitute in one tap", 1100));
      await S.try("waiting", async () => { await S.clearNotes(); await S.scrollToEl(head(S, "Referrals waiting on you"), 140, 700); await S.note(head(S, "Referrals waiting on you"), "Referrals you still need to act on", 900); });
      await S.clearNotes();
    },
  },
  {
    id: "08-give", label: `${P} · Give a referral`,
    prep: async (S) => { await S.goto("/portal/referrals"); await S.scrollToEl(head(S, "Give a referral"), 110, 10); await S.page.mouse.move(600, 300); },
    run: async (S) => {
      await S.try("zoom", () => S.zoom(head(S, "Give a referral"), 1.25, 0.6));
      await S.select("#r-to", /Karan Mehta/);
      await S.fill("#r-contact", "Mr. Suresh Nair"); await S.fill("#r-phone", "9825011223");
      await S.type("#r-need", "Office renovation, wants a site visit this week", 12);
      await S.click(S.page.locator('label[for="w-Hot"]'), 300);
      await S.try("told", () => S.click("#r-told", 280));
      await S.click(btn(S, "Send referral"), 320);
      await S.zoomOut(0.5);
      await S.try("sent", () => S.note(S.page.getByText(/Referral sent to/).first(), "Sent. The member is notified at once", 900));
      await S.clearNotes();
    },
  },
  {
    id: "09-close", label: `${P} · Closed business`,
    prep: async (S) => { await S.goto("/portal/referrals"); await S.page.mouse.move(700, 300); },
    run: async (S) => {
      const move = S.page.getByRole("button", { name: "Move on" });
      await S.try("stages", () => S.note(S.page.locator("thead").first(), "New → Contacted → Quote sent → Closed", 500));
      await S.try("move", async () => { await S.click(move.first(), 380); await S.click(move.first(), 250); });
      await nav(S, "Closed business");
      await S.try("thanks", async () => {
        await S.page.locator("#t-amt").fill("");
        await S.fill("#t-amt", "185000"); await S.fill("#t-note", "Thank you Amit, the packaging order is confirmed.");
        await S.click(btn(S, "Record closed business"), 320);
        await S.note(S.page.locator("tbody tr").first(), "Recorded in rupees, against the member who sent it", 1300);
        await S.clearNotes();
      });
    },
  },
  {
    id: "12-more", label: `${P} · Everything else`,
    prep: async (S) => { await S.scrollTo(0, 10); },
    run: async (S) => {
      await nav(S, "One-to-ones"); await S.try("n1", () => S.note(head(S, "Who to meet next"), "Suggested one-to-ones", 350));
      await nav(S, "Guests"); await S.try("n2", () => S.note(head(S, "Invite a guest"), "Invite on WhatsApp", 350));
      await nav(S, "Member directory"); await S.try("n3", () => S.note("#d-q", "Search every chapter", 350));
      await nav(S, "Events"); await S.try("n4", () => S.click(btn(S, "Register"), 320));
      await nav(S, "Dues & invoices"); await S.try("n5", () => S.note(btn(S, /Pay now/), "Pay by UPI or card, GST invoice", 600));
      await S.clearNotes();
    },
  },
  {
    id: "11-score", label: `${P} · KOIN Score`,
    prep: async (S) => { await S.scrollTo(0, 10); },
    run: async (S) => {
      await nav(S, "KOIN Score");
      await S.try("points", () => S.note(head(S, "Where your points come from").locator("xpath=ancestor::*[contains(@class,'card')][1]"), "Attendance, referrals, one-to-ones, guests, learning", 1600));
      await S.clearNotes();
    },
  },

  {
    id: "11b-card", label: `${P} · My KOIN card`,
    prep: async (S) => { await S.scrollTo(0, 10); },
    run: async (S) => {
      await nav(S, "My KOIN card");
      await S.try("front", () => S.note(S.page.getByText("Member since").locator("xpath=ancestor::div[contains(@class,'rounded-2xl')][1]"), "The printed card, bank-card size", 1100));
      await S.try("back", async () => { await S.clearNotes(); await S.click(S.page.getByRole("tab", { name: /back/i }), 300); await S.note(S.page.getByText("Scan this code").locator("xpath=ancestor::div[contains(@class,'rounded-2xl')][1]"), "QR on the back: check in, or open the profile", 1300); });
      await S.try("status", () => S.note(head(S, "Where your card is").locator("xpath=ancestor::*[contains(@class,'card')][1]"), "Generated → digital → printed → handed over", 1700));
      await S.clearNotes();
    },
  },
  {
    id: "13-leader", label: `${C} · Overview`, transition: "slideleft",
    prep: async (S) => { await signInAs(S, "Chapter leader"); },
    run: async (S) => {
      await S.try("attention", () => S.note(head(S, "Needs your attention").locator("xpath=ancestor::*[contains(@class,'card')][1]"), "Applications, at-risk members, dues, guests", 2300));
      await S.clearNotes();
    },
  },
  {
    id: "14-runner", label: `${C} · Meeting runner`,
    prep: async (S) => { await S.scrollTo(0, 10); },
    run: async (S) => {
      await nav(S, "Meeting runner");
      await S.try("start", async () => { await S.click(btn(S, "Start", true), 320); await S.note(btn(S, "Next", true).locator("xpath=ancestor::*[contains(@class,'rounded')][1]"), "A timer for every agenda item", 900); await S.clearNotes(); });
      await S.try("next", async () => { await S.click(btn(S, "Next", true), 280); await S.click(btn(S, "Next", true), 160); });
      await S.try("tally", async () => { const a = btn(S, "Add 1 referral"); await S.click(a, 380); await S.click(a, 140); await S.click(btn(S, /Add 1 lakh/), 300); await S.note(a.locator("xpath=ancestor::*[contains(@class,'card')][1]"), "Referrals and closed business, counted live", 900); });
      await S.clearNotes();
    },
  },
  {
    id: "15-register", label: `${C} · Register and applications`,
    prep: async (S) => { await S.scrollTo(0, 10); },
    run: async (S) => {
      await nav(S, "Chapter register");
      await S.try("qr", () => S.note(head(S, "QR check-in").locator("xpath=ancestor::*[contains(@class,'card')][1]"), "Members check in by QR code", 900));
      await S.try("mark", async () => { await S.clearNotes(); await S.click(S.page.getByRole("button", { name: "Late", exact: true }).nth(1), 320); });
      await nav(S, "Applications");
      await S.try("board", async () => { await S.click(btn(S, /Kunal Shah/), 380); await S.note(head(S, "Seat-conflict check").locator(".."), "Seat conflicts are held for the committee", 1300); });
      await S.clearNotes();
    },
  },

  {
    id: "15b-cards", label: `${C} · Member cards and door scan`,
    prep: async (S) => { await S.scrollTo(0, 10); },
    run: async (S) => {
      await nav(S, "Member cards");
      await S.try("print", async () => {
        await S.click(btn(S, "Print card", true), 420); await S.sleep(350);
        await S.click(btn(S, "Mark handed over"), 380);
        await S.note(S.page.locator("tbody"), "Print, then hand over at induction", 900);
        await S.clearNotes();
      });
      await S.try("scan", async () => {
        const scan = btn(S, /^Scan /);
        await S.scrollToEl(head(S, "Scan at the door"), 110, 700);
        await S.zoom(scan, 1.3, 0.6);
        await S.click(scan, 350);
        await S.sleep(2100);
        await S.note(S.page.getByText("Added to the chapter register").locator("xpath=ancestor::div[contains(@class,'rounded-[24px]')][1]"), "One scan: present in the register", 1500);
        await S.clearNotes(); await S.zoomOut(0.5);
      });
    },
  },
  {
    id: "18-council", label: `${K} · Overview`, transition: "slideleft",
    prep: async (S) => { await signInAs(S, "Council admin"); },
    run: async (S) => {
      await S.try("league", async () => { await S.sleep(700); await S.scrollToEl(head(S, "Chapter league table"), 150, 800); await S.note(head(S, "Chapter league table").locator("xpath=ancestor::*[contains(@class,'card')][1]"), "Every chapter compared side by side", 1500); });
      await S.clearNotes();
    },
  },
  {
    id: "19-rules", label: `${K} · Chapters, rules, audit`,
    prep: async (S) => { await S.scrollTo(0, 10); },
    run: async (S) => {
      await nav(S, "Chapters");
      await S.try("launch", async () => { await S.scrollToEl(head(S, "Launch a new chapter"), 120, 600); await S.note(head(S, "Launch a new chapter").locator("xpath=ancestor::*[contains(@class,'card')][1]"), "A launch checklist for each new chapter", 800); });
      await nav(S, "Score rules");
      await S.try("weights", async () => { const w = S.page.locator("#w-1"); await S.click(w, 300); for (let i = 0; i < 5; i++) { await S.page.keyboard.press("ArrowUp"); await S.sleep(70); } await S.note(head(S, "Live preview").locator("xpath=ancestor::*[contains(@class,'card')][1]"), "Change a weight, see the effect at once", 900); });
      await nav(S, "Audit log");
      await S.try("audit", () => S.note(head(S, "All entries"), "Every change, who made it and when", 800));
      await S.clearNotes();
    },
  },
  {
    id: "21-outro", transition: "fadeblack",
    prep: showCard(card("Working first draft · sample data", "KOIN<span>CBC</span>", "Website · Member portal · Chapter console · Council console<br>Ready for your feedback.")),
    run: async (S) => { await S.sleep(120); await go(S); },
  },
];
