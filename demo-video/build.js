// Edits the recording into one video: per-scene clips with camera zooms, crossfade transitions,
// narration, transition and click sounds, and word-by-word captions.
//   node build.js            build everything
//   node build.js --final    reuse the scene clips, only redo the final mix
const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");
const ffmpeg = require("ffmpeg-static");

const OUT = path.join(__dirname, "out");
const CLIPS = path.join(OUT, "clips");
const FPS = 30, X = 0.4; // crossfade seconds
const tl = JSON.parse(fs.readFileSync(path.join(OUT, "timeline.json"), "utf8"));
fs.mkdirSync(CLIPS, { recursive: true });
// Scenes whose on-screen actions outlast the narration are played faster (up to 1.6x).
for (const s of tl) {
  const nominal = s.hasAudio ? s.lead + s.audio + 0.5 : s.dur;
  s.speed = Math.min(1.6, Math.max(1, s.dur / nominal));
  s.raw = s.dur; s.dur = s.raw / s.speed; s.clicks = s.clicks.map((c) => c / s.speed);
}

const run = (args, cwd = OUT) => {
  const r = spawnSync(ffmpeg, ["-hide_banner", "-loglevel", "error", "-y", ...args], { cwd, encoding: "utf8", maxBuffer: 1 << 26 });
  if (r.status !== 0) { console.error(r.stderr.slice(-3000)); throw new Error("ffmpeg failed: " + args.slice(0, 6).join(" ")); }
};

// ---- 1. scene clips -------------------------------------------------------------------------
const ease = (t0, d) => { const c = `clip((in/${FPS}-${t0.toFixed(3)})/${d.toFixed(3)},0,1)`; return `(${c}*${c}*(3-2*${c}))`; };
function track(zooms, key, base) {
  let prev = base, expr = String(base);
  for (const k of zooms) {
    const v = k.z === 1 && key !== "z" ? base : k[key];
    if (v !== prev) expr += `+(${(v - prev).toFixed(3)})*${ease(k.t, k.d)}`;
    prev = v;
  }
  return expr;
}

if (!process.argv.includes("--final")) {
  for (const s of tl) {
    const dir = path.join(OUT, "frames", s.id);
    const fr = s.frames.filter((f) => f.t < s.raw);
    if (!fr.length) throw new Error("no frames for " + s.id);
    let list = "ffconcat version 1.0\n";
    fr.forEach((f, i) => {
      const start = i === 0 ? 0 : f.t;
      const end = i + 1 < fr.length ? fr[i + 1].t : s.raw + 0.2;
      list += `file '${f.f}'\nduration ${Math.max(0.001, end - start).toFixed(4)}\n`;
    });
    list += `file '${fr[fr.length - 1].f}'\n`;
    fs.writeFileSync(path.join(dir, "list.txt"), list);
    let vf = `fps=${FPS},scale=1920:1080`;
    if (s.zooms.length) {
      const Z = track(s.zooms, "z", 1), CX = track(s.zooms, "cx", 960), CY = track(s.zooms, "cy", 540);
      vf = `fps=${FPS},scale=3840:2160:flags=bicubic,zoompan=z='${Z}':x='clip((${CX})*2-iw/zoom/2,0,iw-iw/zoom)':y='clip((${CY})*2-ih/zoom/2,0,ih-ih/zoom)':d=1:s=1920x1080:fps=${FPS}`;
    }
    run(["-f", "concat", "-safe", "0", "-i", "list.txt", "-vf", vf + (s.speed > 1.01 ? `,setpts=PTS/${s.speed.toFixed(4)},fps=${FPS}` : "") + ",format=yuv420p", "-t", s.dur.toFixed(3), "-r", String(FPS),
      "-c:v", "libx264", "-preset", "veryfast", "-crf", "14", path.join(CLIPS, s.id + ".mp4")], dir);
    console.log("clip", s.id, s.dur.toFixed(1) + "s", s.zooms.length ? "zoom" : "");
  }
}

// ---- 2. timeline ----------------------------------------------------------------------------
let t = 0;
for (const s of tl) { s.start = t; t += s.dur - X; }
const total = t + X;

// ---- 3. captions ----------------------------------------------------------------------------
const ts = (x) => { const h = Math.floor(x / 3600), m = Math.floor(x / 60) % 60, sec = x % 60; return `${h}:${String(m).padStart(2, "0")}:${sec.toFixed(2).padStart(5, "0")}`; };
let ass = `[Script Info]\nScriptType: v4.00+\nPlayResX: 1920\nPlayResY: 1080\nWrapStyle: 2\nScaledBorderAndShadow: yes\n\n[V4+ Styles]\nFormat: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding\nStyle: Cap,Segoe UI Semibold,56,&H0066C5E9,&H00FFFFFF,&H003D1B07,&H003D1B07,-1,0,0,0,100,100,0.4,0,3,14,0,2,120,120,60,1\nStyle: Tag,Segoe UI Semibold,27,&H0066C5E9,&H0066C5E9,&H003D1B07,&H003D1B07,-1,0,0,0,100,100,1.2,0,3,11,0,9,40,40,34,1\n\n[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n`;
for (const s of tl) {
  const f = path.join(OUT, "audio", s.id + ".json");
  if (!s.hasAudio || !fs.existsSync(f)) continue;
  const words = JSON.parse(fs.readFileSync(f, "utf8"));
  const base = s.start + s.lead;
  let chunk = [];
  const flush = (nextStart) => {
    if (!chunk.length) return;
    const a = chunk[0].t, last = chunk[chunk.length - 1];
    const b = Math.min(last.t + last.d + 0.3, nextStart ?? Infinity);
    let text = "{\\fad(70,90)\\fscx90\\fscy90\\t(0,130,\\fscx100\\fscy100)}";
    chunk.forEach((w, i) => {
      const end = i + 1 < chunk.length ? chunk[i + 1].t : w.t + w.d;
      text += `{\\kf${Math.max(1, Math.round((end - w.t) * 100))}}${w.w}${i + 1 < chunk.length ? " " : ""}`;
    });
    ass += `Dialogue: 0,${ts(base + a)},${ts(base + b)},Cap,,0,0,0,,${text}\n`;
    chunk = [];
  };
  words.forEach((w, i) => {
    const len = chunk.reduce((n, c) => n + c.w.length + 1, 0);
    const gap = chunk.length ? w.t - (chunk[chunk.length - 1].t + chunk[chunk.length - 1].d) : 0;
    if (chunk.length && (chunk.length >= 6 || len + w.w.length > 34 || gap > 0.22)) flush(w.t);
    chunk.push(w);
    if (i === words.length - 1) flush();
  });
}
for (const s of tl) if (s.label) ass += `Dialogue: 1,${ts(s.start + X)},${ts(s.start + s.dur - X)},Tag,,0,0,0,,{\\fad(220,220)}${s.label.replace(" · ", "  ·  ")}\n`;
fs.writeFileSync(path.join(OUT, "subs.ass"), ass, "utf8");

// ---- 4. sounds ------------------------------------------------------------------------------
// Each sound is synthesised, then set to a fixed peak level so it sits well under the voice.
function sound(name, src, af, peakDb) {
  run(["-f", "lavfi", "-i", src, "-af", af, "-ar", "48000", "-ac", "2", "raw-" + name]);
  const r = spawnSync(ffmpeg, ["-hide_banner", "-i", "raw-" + name, "-af", "volumedetect", "-f", "null", "-"], { cwd: OUT, encoding: "utf8" });
  const max = parseFloat((r.stderr.match(/max_volume: (-?[\d.]+)/) || [0, "0"])[1]);
  run(["-i", "raw-" + name, "-af", `volume=${(peakDb - max).toFixed(1)}dB`, name]);
}
// soft airy swish for ordinary cuts
sound("swish.wav", "anoisesrc=d=0.5:c=brown:a=1:seed=3", "bandpass=f=1400:width_type=h:w=1100,afade=t=in:d=0.22:curve=qsin,afade=t=out:st=0.22:d=0.28:curve=qsin", -27);
// warm two-note chime when the walkthrough moves to a new part
sound("chime.wav", "aevalsrc='sin(2*PI*523.25*t)*exp(-5*t)+0.35*sin(2*PI*1046.5*t)*exp(-8*t)+gt(t,0.13)*(sin(2*PI*783.99*(t-0.13))*exp(-4.5*(t-0.13))+0.3*sin(2*PI*1567.98*(t-0.13))*exp(-8*(t-0.13)))':d=1.4:s=48000", "afade=t=in:d=0.008,aecho=0.8:0.5:70:0.25,afade=t=out:st=1.0:d=0.4", -15);
// quiet tap for clicks
sound("tick.wav", "aevalsrc='sin(2*PI*760*t)*exp(-85*t)':d=0.07:s=48000", "afade=t=in:d=0.002", -27);

// ---- 5. final mix ---------------------------------------------------------------------------
const inputs = [], fc = [];
tl.forEach((s) => inputs.push("-i", path.join("clips", s.id + ".mp4")));
let last = "0:v";
tl.forEach((s, i) => {
  if (i === 0) return;
  const out = `v${i}`;
  fc.push(`[${last}][${i}:v]xfade=transition=${s.transition}:duration=${X}:offset=${s.start.toFixed(3)}[${out}]`);
  last = out;
});
fc.push(`[${last}]ass=subs.ass,format=yuv420p[vout]`);

let ai = tl.length; const mix = [];
const addAudio = (file, at, vol = 1) => {
  inputs.push("-i", file);
  const ms = Math.max(0, Math.round(at * 1000));
  fc.push(`[${ai}:a]aresample=48000,aformat=channel_layouts=stereo,volume=${vol},adelay=${ms}:all=1[a${ai}]`);
  mix.push(`[a${ai}]`); ai++;
};
tl.forEach((s, i) => {
  if (s.hasAudio) addAudio(path.join("audio", s.id + ".mp3"), s.start + s.lead, 1.5);
  const part = (x) => (x.label || x.id).split(" · ")[0];
  if (i > 0) addAudio(part(s) !== part(tl[i - 1]) ? "chime.wav" : "swish.wav", s.start + (part(s) !== part(tl[i - 1]) ? 0.05 : -0.05), 1);
  for (const c of s.clicks) if (c < s.dur - 0.1) addAudio("tick.wav", s.start + c, 1);
});
fc.push(`${mix.join("")}amix=inputs=${mix.length}:normalize=0:dropout_transition=0,alimiter=limit=0.95,apad[aout]`);
fs.writeFileSync(path.join(OUT, "graph.txt"), fc.join(";\n"));

const final = path.join(__dirname, "KOIN-demo-walkthrough.mp4");
console.log("mixing", tl.length, "clips,", mix.length, "audio layers, length", (total / 60).toFixed(2), "min");
run([...inputs, "-filter_complex_script", "graph.txt", "-map", "[vout]", "-map", "[aout]", "-t", total.toFixed(3),
  "-c:v", "libx264", "-preset", "medium", "-crf", "19", "-pix_fmt", "yuv420p", "-r", String(FPS),
  "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", final]);
console.log("done:", final, (fs.statSync(final).size / 1e6).toFixed(1) + " MB");
