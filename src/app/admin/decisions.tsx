"use client";

import { useState } from "react";
import { decisions } from "./_data";

/** "Needs a decision" list. Outcomes are kept in local state only. */
export function Decisions() {
  const [outcome, setOutcome] = useState<Record<string, string>>({});
  const waiting = decisions.filter((d) => !outcome[d.id]).length;

  return (
    <section className="card flex flex-col" aria-labelledby="decisions-title">
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 pt-5 pb-3.5">
        <h2 id="decisions-title" className="text-[17px] font-bold">Needs a decision</h2>
        <span className={`chip ${waiting ? "chip-warning" : "chip-success"}`} role="status">
          {waiting ? `${waiting} waiting on you` : "All decided"}
        </span>
      </div>
      <ul className="flex flex-col">
        {decisions.map((d) => (
          <li key={d.id} className="flex flex-col gap-3 border-t border-hairline px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex min-w-0 flex-col gap-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="chip chip-info">{d.kind}</span>
                <span className="chip chip-neutral">{d.scope}</span>
                <span className="text-xs text-mute">{d.when}</span>
              </div>
              <p className="text-sm font-semibold">{d.title}</p>
              <p className="text-[13px] text-mute">{d.detail}</p>
            </div>
            {outcome[d.id] ? (
              <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                <span className={`chip ${outcome[d.id] === d.yes ? "chip-success" : "chip-neutral"}`}>Decided: {outcome[d.id]}</span>
                <button type="button" className="btn btn-secondary" onClick={() => setOutcome({ ...outcome, [d.id]: "" })}>
                  Undo
                </button>
              </div>
            ) : (
              <div className="flex shrink-0 flex-wrap gap-2.5">
                <button type="button" className="btn btn-primary" onClick={() => setOutcome({ ...outcome, [d.id]: d.yes })}>
                  {d.yes}
                </button>
                <button type="button" className="btn btn-secondary" onClick={() => setOutcome({ ...outcome, [d.id]: d.no })}>
                  {d.no}
                </button>
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
