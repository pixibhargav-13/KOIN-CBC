"use client";

import { useState } from "react";
import { Card, ScoreRing, TableWrap, TierChip } from "@/components/ui";
import { me, scoreParts } from "@/lib/data";
import { scoreVersions, tierBands } from "../_data";

const defaults = scoreParts.map((p) => p.max);

/** Editable KOIN Score weights with a live total and preview. Local state only. */
export function ScoreRulesClient() {
  const [weights, setWeights] = useState(defaults);
  const [published, setPublished] = useState(false);

  const total = weights.reduce((a, b) => a + b, 0);
  const valid = total === 100;
  const changed = weights.some((w, i) => w !== defaults[i]);
  // Each component keeps the share the member earned (got / max), scaled by the new weight.
  const preview = Math.round(scoreParts.reduce((n, p, i) => n + (p.got / p.max) * weights[i], 0));

  const set = (i: number, raw: string) => {
    const n = Math.min(100, Math.max(0, Math.round(Number(raw) || 0)));
    setWeights(weights.map((w, j) => (j === i ? n : w)));
    setPublished(false);
  };

  const versions = published
    ? [{ v: "v5", from: "1 Jan 2027", note: "Published from this screen", current: false, next: true }, ...scoreVersions.map((s) => ({ ...s, next: false }))]
    : scoreVersions.map((s) => ({ ...s, next: false }));

  return (
    <>
      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <Card
          title="Weights"
          pad={false}
          action={
            <span className={`chip ${valid ? "chip-success" : "chip-danger"}`} role="status">
              {valid ? "Total 100" : `Total ${total}, must equal 100`}
            </span>
          }
        >
          <TableWrap>
            <table className="tbl">
              <thead>
                <tr>
                  <th scope="col">Component</th>
                  <th scope="col">Weight</th>
                  <th scope="col" className="num">In v4</th>
                </tr>
              </thead>
              <tbody>
                {scoreParts.map((p, i) => (
                  <tr key={p.label}>
                    <th scope="row">{p.label}</th>
                    <td>
                      <label className="field w-24" htmlFor={`w-${i}`}>
                        <span className="sr-only">{p.label} weight</span>
                        <input
                          id={`w-${i}`} type="number" inputMode="numeric" min={0} max={100}
                          className="tabular-nums" value={weights[i]} onChange={(e) => set(i, e.target.value)}
                        />
                      </label>
                    </td>
                    <td className="num text-mute">{defaults[i]}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <th scope="row" className="px-4 py-3.5 text-left">Total</th>
                  <td className="px-4 py-3.5 font-semibold tabular-nums">{total}</td>
                  <td className="num px-4 py-3.5 text-mute">100</td>
                </tr>
              </tfoot>
            </table>
          </TableWrap>
          <div className="flex flex-col gap-3 border-t border-hairline px-5 py-4">
            {!valid && (
              <p className="flex flex-wrap items-center gap-2 text-sm">
                <span className="chip chip-warning">Cannot publish</span>
                <span className="text-ink-2">
                  {total > 100 ? `Remove ${total - 100} points` : `Add ${100 - total} points`} so the seven weights add up to 100.
                </span>
              </p>
            )}
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button" className="btn btn-primary disabled:cursor-not-allowed disabled:opacity-50" disabled={!valid || published} aria-disabled={!valid || published}
                onClick={() => setPublished(true)}
              >
                Publish as v5
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => { setWeights(defaults); setPublished(false); }}>
                Reset to v4
              </button>
              {published && <span className="chip chip-success" role="status">v5 published, effective 1 Jan 2027</span>}
              {!published && valid && !changed && <span className="text-[13px] text-mute">Same as v4.</span>}
            </div>
          </div>
        </Card>

        <div className="flex flex-col gap-4">
          <Card title="Live preview">
            <div className="flex flex-wrap items-center gap-5">
              <ScoreRing score={preview} size={112} />
              <div className="flex min-w-0 flex-1 flex-col gap-2">
                <p className="text-sm" role="status">
                  With these weights, {me.name} scores <span className="font-bold tabular-nums">{preview}</span>
                  {preview !== me.score && <span className="text-mute"> (now {me.score})</span>}.
                </p>
                <div><TierChip score={preview} /></div>
                <p className="text-[13px] text-mute">Each component keeps the share she has earned, scaled to its new weight.</p>
              </div>
            </div>
          </Card>

          <Card title="Tier bands" pad={false}>
            <TableWrap>
              <table className="tbl">
                <tbody>
                  {tierBands.map((t) => (
                    <tr key={t.tier}>
                      <th scope="row"><TierChip score={t.score} /></th>
                      <td className="num">{t.band}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </TableWrap>
          </Card>
        </div>
      </div>

      <Card title="Version history" pad={false}>
        <TableWrap>
          <table className="tbl">
            <thead>
              <tr>
                <th scope="col">Version</th>
                <th scope="col">Effective from</th>
                <th scope="col">What changed</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {versions.map((v) => (
                <tr key={v.v}>
                  <th scope="row">{v.v}</th>
                  <td className="whitespace-nowrap">{v.from}</td>
                  <td className="min-w-[240px]">{v.note}</td>
                  <td>
                    {v.next ? (
                      <span className="chip chip-info">Scheduled</span>
                    ) : v.current ? (
                      <span className="chip chip-success">In force</span>
                    ) : (
                      <span className="chip chip-neutral">Retired</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </TableWrap>
      </Card>
    </>
  );
}
