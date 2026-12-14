"use client";

import { useState } from "react";
import { Card, TableWrap } from "@/components/ui";
import { feePlans, inr } from "@/lib/data";

/** Fee plans with editable amounts. Local state only. */
export function FeePlans() {
  const [amounts, setAmounts] = useState(feePlans.map((p) => p.amount));
  const [saved, setSaved] = useState(false);
  const changed = amounts.some((a, i) => a !== feePlans[i].amount);

  const set = (i: number, raw: string) => {
    const n = Math.max(0, Math.round(Number(raw) || 0));
    setAmounts(amounts.map((a, j) => (j === i ? n : a)));
    setSaved(false);
  };

  return (
    <Card
      title="Fee plans"
      pad={false}
      action={
        saved ? (
          <span className="chip chip-success" role="status">Saved for new invoices</span>
        ) : changed ? (
          <span className="chip chip-warning" role="status">Changes not saved</span>
        ) : (
          <span className="chip chip-neutral">No changes</span>
        )
      }
    >
      <TableWrap>
        <table className="tbl">
          <thead>
            <tr>
              <th scope="col">Plan</th>
              <th scope="col">Period</th>
              <th scope="col">Amount before GST (₹)</th>
              <th scope="col">GST</th>
              <th scope="col" className="num">GST amount</th>
              <th scope="col" className="num">Member pays</th>
            </tr>
          </thead>
          <tbody>
            {feePlans.map((p, i) => {
              const gst = Math.round(amounts[i] * 0.18);
              return (
                <tr key={p.name}>
                  <th scope="row">{p.name}</th>
                  <td>{p.period}</td>
                  <td>
                    <label className="field w-32" htmlFor={`fee-${i}`}>
                      <span className="sr-only">{p.name} amount in rupees</span>
                      <input
                        id={`fee-${i}`} type="number" inputMode="numeric" min={0} step={50}
                        className="tabular-nums" value={amounts[i]} onChange={(e) => set(i, e.target.value)}
                      />
                    </label>
                  </td>
                  <td>{p.gst}</td>
                  <td className="num">{inr(gst)}</td>
                  <td className="num font-semibold">{inr(amounts[i] + gst)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </TableWrap>
      <div className="flex flex-col gap-3 border-t border-hairline px-5 py-4">
        <p className="text-[13px] text-mute">
          GST at 18% is added to every fee and shown as a separate line on the tax invoice. A changed amount applies to invoices
          raised from now on; invoices already issued keep the amount they were raised at.
        </p>
        <div className="flex flex-wrap gap-2.5">
          <button type="button" className="btn btn-primary disabled:cursor-not-allowed disabled:opacity-50" disabled={!changed} aria-disabled={!changed} onClick={() => setSaved(true)}>
            Save fee plans
          </button>
          <button type="button" className="btn btn-secondary" onClick={() => { setAmounts(feePlans.map((p) => p.amount)); setSaved(false); }}>
            Reset
          </button>
        </div>
      </div>
    </Card>
  );
}
