// Records every scene and writes out/timeline.json for build.js.
//   node record.js            full recording
//   FAST=1 node record.js     quick dry run that only checks the clicks work
//   node record.js 08-give    re-record chosen scenes only (prep of earlier scenes is skipped,
//                             so each chosen scene must be able to start from its own prep)
const fs = require("fs");
const path = require("path");
const { start, OUT, FAST } = require("./rec");
const scenes = require("./scenes");

const only = process.argv.slice(2);
const audioLen = (id) => {
  const f = path.join(OUT, "audio", id + ".json");
  if (!fs.existsSync(f)) return 0;
  const w = JSON.parse(fs.readFileSync(f, "utf8"));
  return w.length ? w[w.length - 1].t + w[w.length - 1].d : 0;
};

(async () => {
  const r = await start();
  const tlFile = path.join(OUT, "timeline.json");
  const prev = fs.existsSync(tlFile) ? JSON.parse(fs.readFileSync(tlFile, "utf8")) : [];
  const done = [];
  for (const def of scenes) {
    if (only.length && !only.includes(def.id)) {
      const old = prev.find((p) => p.id === def.id);
      if (old) done.push(old);
      continue;
    }
    try {
      done.push(await r.record(def, audioLen(def.id)));
    } catch (e) {
      r.warnings.push(`[${def.id}] FAILED: ${e.message.split("\n")[0]}`);
      console.log(def.id, "FAILED", e.message.split("\n")[0]);
    }
  }
  await r.close();
  if (!FAST) fs.writeFileSync(tlFile, JSON.stringify(done));
  console.log("\nWARNINGS", r.warnings.length);
  for (const w of [...new Set(r.warnings)]) console.log(" -", w);
  console.log("total", done.reduce((a, s) => a + s.dur, 0).toFixed(1) + "s");
})();
