"use client";

import { useState } from "react";
import { Avatar, Card, DemoNote, TableWrap } from "@/components/ui";
import { myChapter } from "@/lib/data";
import { chapterMembers, defaultMark, leader, marks, markTone, otherMembers, qrCheckedIn, type Mark } from "../_data";

/** A drawn stand-in for the meeting QR code: fixed pattern, three finder squares. */
function QrPlaceholder() {
  const n = 21;
  const inFinder = (x: number, y: number) => (x < 7 && y < 7) || (x > n - 8 && y < 7) || (x < 7 && y > n - 8);
  const cells: [number, number][] = [];
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!inFinder(x, y) && (x * 7 + y * 13 + x * y + ((x ^ y) % 5)) % 3 === 0) cells.push([x, y]);
  const finders: [number, number][] = [[0, 0], [n - 7, 0], [0, n - 7]];
  return (
    <svg viewBox={`-1 -1 ${n + 2} ${n + 2}`} width="148" height="148" role="img" aria-label="Sample QR code for meeting check-in" className="rounded-lg border border-hairline bg-white">
      {cells.map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#0f1e33" />)}
      {finders.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width="7" height="7" fill="#0f1e33" />
          <rect x={x + 1} y={y + 1} width="5" height="5" fill="#ffffff" />
          <rect x={x + 2} y={y + 2} width="3" height="3" fill="#0f1e33" />
        </g>
      ))}
    </svg>
  );
}

export function RegisterBoard() {
  const [state, setState] = useState<Record<string, Mark>>(() => Object.fromEntries(chapterMembers.map((p) => [p.slug, defaultMark(p)])));
  const [locked, setLocked] = useState(false);

  const count = (k: Mark) => chapterMembers.filter((p) => state[p.slug] === k).length + (k === "Present" ? otherMembers : 0);

  return (
    <>
      {locked ? (
        <div role="status" className="card flex flex-wrap items-center gap-3 p-5">
          <span className="chip chip-success">Finalised</span>
          <p className="min-w-[200px] flex-1 text-sm">
            Register for 11 Dec is locked and sent to the council. Finalised by {leader.name}, {leader.role}. Absences and KOIN Scores have been updated.
          </p>
          <button type="button" className="btn btn-secondary" onClick={() => setLocked(false)}>Reopen register</button>
        </div>
      ) : (
        <div className="card flex flex-wrap items-center gap-3 p-5">
          <span className="chip chip-warning">Not finalised</span>
          <p className="min-w-[200px] flex-1 text-sm">Check the marks below, then finalise. Members see their attendance once the register is locked.</p>
          <button type="button" className="btn btn-primary" onClick={() => setLocked(true)}>Finalise register</button>
        </div>
      )}

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5" aria-live="polite">
        {marks.map((k) => (
          <div key={k} className="card flex flex-col gap-2 p-5">
            <span className={`chip self-start ${markTone[k]}`}>{k}</span>
            <span className="font-[family-name:var(--font-display)] text-[28px] leading-none font-bold tabular-nums">{count(k)}</span>
            <span className="text-[13px] text-mute">of {myChapter.members} members</span>
          </div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_300px]">
        <Card title="Mark attendance" pad={false} action={<span className={`chip ${locked ? "chip-success" : "chip-neutral"}`}>{locked ? "Locked" : "Editable"}</span>}>
          <TableWrap>
            <table className="tbl">
              <thead>
                <tr>
                  <th scope="col">Member</th>
                  <th scope="col">Marked</th>
                  <th scope="col">Change mark</th>
                </tr>
              </thead>
              <tbody>
                {chapterMembers.map((p) => (
                  <tr key={p.slug}>
                    <th scope="row">
                      <div className="flex items-center gap-3 whitespace-nowrap">
                        <Avatar name={p.name} size={36} />
                        <div className="flex flex-col">
                          <span>{p.name}</span>
                          <span className="text-[13px] font-normal text-mute">{p.category}</span>
                        </div>
                      </div>
                    </th>
                    <td><span className={`chip ${markTone[state[p.slug]]}`}>{state[p.slug]}</span></td>
                    <td>
                      <div role="group" aria-label={`Attendance for ${p.name}`} className="inline-flex rounded-full border border-hairline-input bg-white p-0.5">
                        {marks.map((k) => {
                          const on = state[p.slug] === k;
                          return (
                            <button
                              key={k} type="button" aria-pressed={on} disabled={locked}
                              onClick={() => setState((s) => ({ ...s, [p.slug]: k }))}
                              className={`min-h-11 cursor-pointer rounded-full px-3 text-[13px] font-semibold whitespace-nowrap disabled:cursor-not-allowed ${on ? "bg-navy text-white" : "text-ink-2 hover:bg-soft disabled:opacity-50"}`}
                            >
                              {k}
                            </button>
                          );
                        })}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </TableWrap>
          <div className="border-t border-hairline p-5">
            <DemoNote>
              Showing {chapterMembers.length} sample members. The other {otherMembers} checked in by QR and are counted as Present.
            </DemoNote>
          </div>
        </Card>

        <Card title="QR check-in">
          <div className="flex flex-col items-start gap-4">
            <QrPlaceholder />
            <div className="flex flex-col gap-1">
              <span className="font-[family-name:var(--font-display)] text-[22px] leading-tight font-bold tabular-nums">
                {qrCheckedIn} of {myChapter.members}
              </span>
              <span className="text-sm text-mute">checked in by QR. The rest are marked by hand here.</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-neutral-bg" aria-hidden="true">
              <div className="h-full rounded-full bg-navy" style={{ width: `${(qrCheckedIn / myChapter.members) * 100}%` }} />
            </div>
            <p className="text-[13px] text-mute">Members scan this code at the door from 7:15 AM. It closes 10 minutes after the meeting starts; later arrivals are marked Late.</p>
          </div>
        </Card>
      </div>
    </>
  );
}
