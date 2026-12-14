// Recording core: captures the browser with the DevTools screencast (sharp 1920x1080 frames),
// shows a visible cursor, and logs zoom keyframes and click times for the editor (build.js).
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

const OUT = path.join(__dirname, "out");
const FAST = !!process.env.FAST; // dry run: no pacing waits, no frames written
const BASE = "http://localhost:3000";
const VW = 1536, VH = 864, SCALE = 1.25; // 1536x864 CSS px at 1.25 = 1920x1080 frames

const cursorScript = () => {
  if (window.__cur) return;
  const add = () => {
    if (!document.body || document.getElementById("__cur")) return;
    const c = document.createElement("div");
    c.id = "__cur";
    c.style.cssText = "position:fixed;left:0;top:0;z-index:2147483647;pointer-events:none;width:26px;height:26px;transform:translate(-200px,-200px);transition:transform 40ms linear";
    c.innerHTML = '<svg width="26" height="26" viewBox="0 0 24 24"><path d="M5 3l14 8.2-6.3 1.5L10 19z" fill="#0B2A5B" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';
    document.body.appendChild(c);
    window.__cur = c;
    const p = window.__curPos || JSON.parse(sessionStorage.getItem("__curPos") || "null");
    if (p) c.style.transform = `translate(${p.x - 4}px,${p.y - 2}px)`;
  };
  document.addEventListener("DOMContentLoaded", add);
  add();
  window.addEventListener("mousemove", (e) => {
    add();
    window.__curPos = { x: e.clientX, y: e.clientY };
    sessionStorage.setItem("__curPos", JSON.stringify(window.__curPos));
    if (window.__cur) window.__cur.style.transform = `translate(${e.clientX - 4}px,${e.clientY - 2}px)`;
  }, true);
  window.addEventListener("mousedown", (e) => {
    const r = document.createElement("div");
    r.style.cssText = `position:fixed;left:${e.clientX - 22}px;top:${e.clientY - 22}px;width:44px;height:44px;border-radius:50%;border:3px solid #C99A2E;background:rgba(233,197,102,.28);z-index:2147483646;pointer-events:none;transition:transform .45s ease-out,opacity .45s ease-out;transform:scale(.3);opacity:1`;
    document.body.appendChild(r);
    requestAnimationFrame(() => { r.style.transform = "scale(1.25)"; r.style.opacity = "0"; });
    setTimeout(() => r.remove(), 500);
  }, true);
};

async function start() {
  const browser = await chromium.launch({ args: [`--force-device-scale-factor=${SCALE}`, "--hide-scrollbars"] });
  const ctx = await browser.newContext({ viewport: { width: VW, height: VH } });
  await ctx.addInitScript(cursorScript);
  const page = await ctx.newPage();
  const cdp = await ctx.newCDPSession(page);
  const warnings = [];
  page.on("pageerror", (e) => warnings.push("pageerror: " + e.message.slice(0, 200)));
  page.on("console", (m) => m.type() === "error" && warnings.push("console: " + m.text().slice(0, 200)));

  let scene = null; // { id, dir, frames: [{t, f}], t0 }
  let frameNo = 0;
  cdp.on("Page.screencastFrame", (f) => {
    cdp.send("Page.screencastFrameAck", { sessionId: f.sessionId }).catch(() => {});
    if (!scene || FAST) return;
    const name = String(frameNo++).padStart(6, "0") + ".jpg";
    fs.writeFileSync(path.join(scene.dir, name), Buffer.from(f.data, "base64"));
    scene.frames.push({ t: Date.now() / 1000 - scene.t0, f: name });
  });
  await cdp.send("Page.startScreencast", { format: "jpeg", quality: 93, everyNthFrame: 1 });

  const mouse = { x: VW / 2, y: VH / 2 };
  const sleep = (ms) => (FAST ? Promise.resolve() : page.waitForTimeout(ms));

  /** S: helpers bound to the running scene. */
  const S = {
    page, sleep, warnings, BASE,
    elapsed: () => (scene ? Date.now() / 1000 - scene.t0 : 0),
    /** Wait until the scene clock reaches `sec`. */
    at: async (sec) => { const w = sec - S.elapsed(); if (w > 0) await sleep(w * 1000); },
    /** Fraction of the narration length. */
    frac: (f) => S.at(scene.lead + f * scene.audio),
    goto: async (url) => { await page.goto(url.startsWith("http") ? url : BASE + url, { waitUntil: "load" }); await page.waitForTimeout(FAST ? 150 : 500); },
    loc: (sel) => (typeof sel === "string" ? page.locator(sel).first() : sel),
    box: async (sel) => {
      const l = S.loc(sel);
      await l.scrollIntoViewIfNeeded({ timeout: 4000 });
      return l.boundingBox();
    },
    move: async (sel, ms = 650) => {
      let x, y;
      if (Array.isArray(sel)) [x, y] = sel;
      else { const b = await S.box(sel); x = b.x + Math.min(b.width / 2, 220); y = b.y + b.height / 2; }
      const steps = FAST ? 1 : Math.max(8, Math.round(ms / 16));
      await page.mouse.move(x, y, { steps });
      mouse.x = x; mouse.y = y;
    },
    click: async (sel, ms = 650) => {
      await S.move(sel, ms);
      await sleep(140);
      if (scene) scene.clicks.push(S.elapsed());
      await page.mouse.down(); await sleep(60); await page.mouse.up();
      await sleep(250);
    },
    type: async (sel, text, perChar = 38) => {
      await S.click(sel, 450);
      await page.keyboard.type(text, { delay: FAST ? 0 : perChar });
    },
    /** Fill a field in one go (fast), with the cursor moving to it first. */
    fill: async (sel, text) => { await S.move(sel, 260); await S.loc(sel).fill(text); await sleep(170); },
    /** Spotlight an element and pin a short label to it. Stays until clearNotes(). */
    note: async (sel, text, hold = 0) => {
      const b = Array.isArray(sel) ? { x: sel[0], y: sel[1], width: sel[2], height: sel[3] } : await S.box(sel);
      await page.evaluate(([b, text]) => {
        document.querySelectorAll(".__note").forEach((n) => n.remove());
        const pad = 8, r = { x: b.x - pad, y: b.y - pad, w: b.width + pad * 2, h: b.height + pad * 2 };
        const ring = document.createElement("div"); ring.className = "__note";
        ring.style.cssText = `position:fixed;left:${r.x}px;top:${r.y}px;width:${r.w}px;height:${r.h}px;border:3px solid #E9C566;border-radius:14px;box-shadow:0 0 0 9999px rgba(7,27,61,.34);z-index:2147483600;pointer-events:none;opacity:0;transform:scale(1.04);transition:opacity .28s ease,transform .28s ease`;
        const tag = document.createElement("div"); tag.className = "__note";
        const below = r.y + r.h + 58 < innerHeight;
        tag.textContent = text;
        tag.style.cssText = `position:fixed;left:${Math.max(12, Math.min(r.x, innerWidth - 460))}px;top:${below ? r.y + r.h + 12 : r.y - 50}px;max-width:440px;padding:9px 16px;border-radius:999px;background:#071B3D;color:#fff;font:600 16px/1.3 Inter,"Segoe UI",sans-serif;border:1.5px solid #E9C566;z-index:2147483601;pointer-events:none;opacity:0;transform:translateY(${below ? -8 : 8}px);transition:opacity .3s ease .08s,transform .3s ease .08s;white-space:nowrap`;
        document.body.append(ring, tag);
        requestAnimationFrame(() => { ring.style.opacity = "1"; ring.style.transform = "none"; tag.style.opacity = "1"; tag.style.transform = "none"; });
      }, [b, text]);
      await sleep(350 + hold);
    },
    clearNotes: async () => { await page.evaluate(() => document.querySelectorAll(".__note").forEach((n) => { n.style.opacity = "0"; setTimeout(() => n.remove(), 250); })); await sleep(200); },
    select: async (sel, label) => { await S.move(sel, 450); await S.loc(sel).selectOption({ label }).catch(async () => S.loc(sel).selectOption(label)); await sleep(250); },
    scrollTo: async (y, ms = 1400) => {
      await page.evaluate(([y, ms]) => new Promise((res) => {
        const el = document.scrollingElement, from = el.scrollTop, start = performance.now();
        const step = (now) => { const p = Math.min(1, (now - start) / ms), e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; el.scrollTop = from + (y - from) * e; p < 1 ? requestAnimationFrame(step) : res(); };
        requestAnimationFrame(step);
      }), [y, FAST ? 1 : ms]);
    },
    scrollToEl: async (sel, offset = 120, ms = 1400) => {
      const top = await S.loc(sel).evaluate((e) => e.getBoundingClientRect().top + document.scrollingElement.scrollTop, null, { timeout: 4000 });
      await S.scrollTo(Math.max(0, top - offset), ms);
    },
    /** Zoom the camera (done in the edit) onto an element or a point. scale 1 = full view. */
    zoom: async (sel, scale = 1.5, dur = 0.9) => {
      let cx = VW / 2, cy = VH / 2;
      if (Array.isArray(sel)) [cx, cy] = sel;
      else if (sel) { const b = await S.box(sel); cx = b.x + b.width / 2; cy = b.y + b.height / 2; }
      scene.zooms.push({ t: S.elapsed(), d: dur, z: scale, cx: cx * SCALE, cy: cy * SCALE });
      await sleep(dur * 1000);
    },
    zoomOut: (dur = 0.8) => S.zoom(null, 1, dur),
    /** Run a step; a missing element is logged instead of stopping the recording. */
    try: async (label, fn) => { try { await fn(); } catch (e) { warnings.push(`[${scene?.id}] ${label}: ${e.message.split("\n")[0]}`); } },
  };

  /**
   * Record one scene. `prep` runs off camera, `run` on camera.
   * The clip lasts lead + narration + tail seconds (or `fixed` seconds for silent cards).
   */
  async function record(def, audioLen) {
    const dir = path.join(OUT, "frames", def.id);
    if (!FAST) { fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true }); }
    scene = null;
    if (def.prep) await def.prep(S);
    await page.waitForTimeout(FAST ? 50 : 350);
    const lead = def.lead ?? 0.35, tail = def.tail ?? 0.5;
    let dur = def.fixed ?? lead + audioLen + tail;
    const sc = { id: def.id, dir, frames: [], zooms: [], clicks: [], t0: Date.now() / 1000, lead, audio: audioLen, dur, label: def.label || "", section: def.section || null, transition: def.transition || "fade" };
    scene = sc;
    // Force a first frame so the clip never starts empty.
    await page.evaluate(() => { const d = document.createElement("i"); d.style.cssText = "position:fixed;left:0;top:0;width:1px;height:1px;opacity:.01"; document.body.appendChild(d); requestAnimationFrame(() => d.remove()); });
    if (def.run) await def.run(S);
    const over = S.elapsed() - dur;
    if (over > -0.4) { if (over > 0.6) warnings.push(`[${def.id}] actions ran ${over.toFixed(1)}s past the narration (clip extended)`); dur = S.elapsed() + 0.35; }
    await S.at(dur);
    if (sc.zooms.length && sc.zooms[sc.zooms.length - 1].z !== 1) warnings.push(`[${def.id}] scene ends zoomed in`);
    scene = null;
    console.log(def.id.padEnd(18), dur.toFixed(1) + "s", sc.frames.length + " frames", sc.zooms.length + " zooms");
    return { id: sc.id, dur: Math.max(dur, 0), lead, audio: audioLen, hasAudio: !def.fixed, frames: sc.frames, zooms: sc.zooms, clicks: sc.clicks, label: sc.label, section: sc.section, transition: sc.transition };
  }

  return { S, record, close: () => browser.close(), warnings };
}

module.exports = { start, OUT, FAST, VW, VH, SCALE, BASE };
