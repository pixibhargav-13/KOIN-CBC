"use client";

import { useRef, useState } from "react";
import { Avatar, Card } from "@/components/ui";
import { applications, applicationStages } from "@/lib/data";

type App = (typeof applications)[number] & { outcome?: "Declined" | "Inducted" };
const committee = ["Dr. Sneha Rao", "Neha Joshi", "Karan Mehta"];
const waitingStages = ["Applied", "Conflict check", "Interview"];

export function ApplicationsBoard() {
  const [apps, setApps] = useState<App[]>(applications);
  const [selected, setSelected] = useState<string | null>(null);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const panel = useRef<HTMLDivElement>(null);

  const open = apps.filter((a) => !a.outcome);
  const closed = apps.filter((a) => a.outcome);
  const current = apps.find((a) => a.name === selected) ?? null;
  const patch = (name: string, change: Partial<App>) => setApps((list) => list.map((a) => (a.name === name ? { ...a, ...change } : a)));

  const select = (name: string) => {
    setSelected(name);
    requestAnimationFrame(() => panel.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }));
  };
  const advance = (a: App) => {
    const i = applicationStages.indexOf(a.stage);
    if (i === applicationStages.length - 1) patch(a.name, { outcome: "Inducted" });
    else patch(a.name, { stage: applicationStages[i + 1] });
  };

  const waiting = open.filter((a) => waitingStages.includes(a.stage)).length;
  const conflicts = open.filter((a) => a.conflict !== "None").length;
  const approvals = current ? (current.votes === "—" ? 0 : Number(current.votes[0])) : 0;
  const hasConflict = current ? current.conflict !== "None" : false;
  const isLast = current ? applicationStages.indexOf(current.stage) === applicationStages.length - 1 : false;

  return (
    <>
      <div className="card flex flex-wrap items-center gap-x-6 gap-y-3 p-5" aria-live="polite">
        <div className="flex items-center gap-3">
          <span className="font-[family-name:var(--font-display)] text-[26px] leading-none font-bold tabular-nums">{waiting}</span>
          <span className="text-sm">waiting on the committee</span>
          <span className="chip chip-warning">Waiting</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-[family-name:var(--font-display)] text-[26px] leading-none font-bold tabular-nums">{conflicts}</span>
          <span className="text-sm">with a seat conflict</span>
          <span className={`chip ${conflicts ? "chip-danger" : "chip-success"}`}>{conflicts ? "Conflict" : "Clear"}</span>
        </div>
        <span className="text-[13px] text-mute">Select a card to see the conflict check, votes and notes.</span>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px] xl:items-start">
        <div className="overflow-x-auto pb-2">
          <div className="grid min-w-max grid-flow-col auto-cols-[230px] gap-3">
            {applicationStages.map((stage) => {
              const cards = open.filter((a) => a.stage === stage);
              return (
                <section key={stage} aria-label={`${stage}, ${cards.length} applications`} className="flex flex-col gap-3 rounded-[14px] bg-neutral-bg p-3">
                  <div className="flex items-center justify-between px-1">
                    <h2 className="text-sm font-bold">{stage}</h2>
                    <span className="text-[13px] font-semibold text-mute tabular-nums">{cards.length}</span>
                  </div>
                  {cards.length === 0 && <p className="px-1 py-3 text-[13px] text-mute">No one at this stage.</p>}
                  {cards.map((a) => (
                    <button
                      key={a.name} type="button" onClick={() => select(a.name)} aria-pressed={selected === a.name}
                      className={`flex cursor-pointer flex-col gap-2 rounded-[10px] border bg-white p-3.5 text-left ${selected === a.name ? "border-navy outline-1 outline-navy" : "border-hairline hover:border-hairline-input"}`}
                    >
                      <span className="text-sm font-semibold">{a.name}</span>
                      <span className="text-[13px] text-mute">{a.business}</span>
                      <span className="chip chip-info self-start">{a.category}</span>
                      {a.conflict !== "None" && <span className="chip chip-danger self-start">Seat conflict</span>}
                      <span className="text-[13px] text-mute">Sponsor: {a.sponsor}</span>
                      <span className="flex justify-between gap-2 text-[13px] text-mute">
                        <span>Applied {a.applied}</span>
                        <span>{a.votes === "—" ? "No votes yet" : `Votes ${a.votes}`}</span>
                      </span>
                    </button>
                  ))}
                </section>
              );
            })}
          </div>
        </div>

        <div ref={panel} className="scroll-mt-4">
          {current ? (
            <Card title={current.name} action={<span className={`chip ${current.outcome === "Declined" ? "chip-danger" : current.outcome === "Inducted" ? "chip-success" : "chip-info"}`}>{current.outcome ?? current.stage}</span>}>
              <div className="flex flex-col gap-5">
                <div className="flex items-center gap-3">
                  <Avatar name={current.name} size={44} />
                  <div className="flex flex-col gap-0.5 text-sm">
                    <span className="font-semibold">{current.business}</span>
                    <span className="text-mute">{current.category} · sponsored by {current.sponsor} · applied {current.applied}</span>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="text-sm font-bold">Seat-conflict check</h3>
                  <div className="flex flex-wrap items-center gap-2.5 text-sm">
                    <span className={`chip ${hasConflict ? "chip-danger" : "chip-success"}`}>{hasConflict ? "Conflict" : "Seat open"}</span>
                    <span>{hasConflict ? `${current.conflict}.` : `No member holds the ${current.category.toLowerCase()} seat.`}</span>
                  </div>
                  {hasConflict && !current.outcome && (
                    <>
                      <p className="text-[13px] text-mute">The committee must decide whether the two specialisms can sit side by side before this application moves on.</p>
                      <button type="button" className="btn btn-secondary self-start" onClick={() => patch(current.name, { conflict: "None" })}>
                        Record: committee cleared the conflict
                      </button>
                    </>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="text-sm font-bold">Committee votes</h3>
                  <ul className="flex flex-col gap-2">
                    {committee.map((c, i) => (
                      <li key={c} className="flex items-center justify-between gap-3 text-sm">
                        <span>{c}</span>
                        <span className={`chip ${i < approvals ? "chip-success" : "chip-neutral"}`}>{i < approvals ? "Approve" : "Not voted"}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="field">
                  <label htmlFor="app-notes">Committee notes</label>
                  <textarea
                    id="app-notes" rows={4} placeholder="Interview impressions, reference calls, conditions"
                    value={notes[current.name] ?? ""} onChange={(e) => setNotes((n) => ({ ...n, [current.name]: e.target.value }))}
                  />
                </div>

                {current.outcome ? (
                  <div className="flex flex-wrap items-center gap-3">
                    <p className="flex-1 text-sm text-mute">
                      {current.outcome === "Inducted" ? "Induction complete. The seat is now held." : "Application declined. The applicant has been told by WhatsApp."}
                    </p>
                    <button type="button" className="btn btn-secondary" onClick={() => patch(current.name, { outcome: undefined })}>Undo</button>
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="button" className="btn btn-primary disabled:cursor-not-allowed disabled:opacity-50"
                      disabled={hasConflict} onClick={() => advance(current)}
                    >
                      {isLast ? "Complete induction" : "Move to next stage"}
                    </button>
                    <button type="button" className="btn btn-secondary" onClick={() => patch(current.name, { outcome: "Declined" })}>Decline</button>
                  </div>
                )}
              </div>
            </Card>
          ) : (
            <Card title="Application details">
              <p className="text-sm text-mute">Select an application from the board to review it.</p>
            </Card>
          )}
        </div>
      </div>

      {closed.length > 0 && (
        <Card title="Closed in this session">
          <ul className="flex flex-col gap-3">
            {closed.map((a) => (
              <li key={a.name} className="flex flex-wrap items-center gap-3 text-sm">
                <span className="font-semibold">{a.name}</span>
                <span className="text-mute">{a.category}</span>
                <span className={`chip ${a.outcome === "Declined" ? "chip-danger" : "chip-success"}`}>{a.outcome}</span>
                <button type="button" className="link flex min-h-11 cursor-pointer items-center" onClick={() => select(a.name)}>View</button>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </>
  );
}
