"use client";

import { useState } from "react";
import { Bar, Card, StatGrid, StatTile, Status } from "@/components/ui";
import { toast } from "@/components/toaster";
import { learning } from "@/lib/data";

const BASE_HOURS = 7.5; // learning hours in the last 6 months before this visit
const seedDone = learning.filter((l) => l.done).map((l) => l.title);

/** Lesson list. Finishing a lesson updates the counts on this screen only. */
export function Lessons() {
  const [done, setDone] = useState<string[]>(seedDone);
  const [open, setOpen] = useState<string | null>(null);

  const finished = learning.filter((l) => done.includes(l.title));
  const listHours = finished.reduce((a, l) => a + l.hours, 0);
  const added = finished.filter((l) => !seedDone.includes(l.title)).reduce((a, l) => a + l.hours, 0);
  const onboarding = Math.min(4, 3 + finished.filter((l) => !seedDone.includes(l.title)).length);

  const finish = (title: string, hours: number) => {
    setDone((d) => [...d, title]);
    setOpen(null);
    toast(`Lesson finished. ${hours} learning hours added`);
  };

  return (
    <>
      <StatGrid>
        <StatTile label="Learning hours, 6 months" value={String(BASE_HOURS + added)} note={added ? `${added} added today` : "0.3 a week"} tone={added ? "success" : "mute"} />
        <StatTile label="Lessons finished" value={`${finished.length} of ${learning.length}`} note={`${listHours} hours from this list`} />
        <StatTile label="Score from learning" value="5 / 10" note="0.5 a week earns full marks · updates weekly" tone="warning" />
        <StatTile label="This week's learning slot" value="5 min" note="Anita D'Souza, at the meeting" />
      </StatGrid>

      <div className="grid items-start gap-5 xl:grid-cols-[1fr_340px]">
        <Card title="Lessons">
          <ul className="flex flex-col divide-y divide-hairline">
            {learning.map((l) => (
              <li key={l.title} className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex min-w-[200px] flex-1 flex-col gap-1">
                    <span className="text-[15px] font-semibold">{l.title}</span>
                    <span className="text-[13px] text-mute">{l.track} · {l.mins} minutes · {l.hours} learning hours</span>
                  </div>
                  {done.includes(l.title) ? (
                    <Status tone="chip-success">Finished</Status>
                  ) : open === l.title ? (
                    <Status tone="chip-info">In progress</Status>
                  ) : (
                    <button type="button" className="btn btn-secondary min-h-10 px-4" onClick={() => setOpen(l.title)}>Start</button>
                  )}
                </div>
                {open === l.title && (
                  <div className="flex flex-col gap-3 rounded-[10px] bg-soft p-4">
                    <p className="text-sm leading-relaxed text-ink-2">
                      {l.mins}-minute lesson in the {l.track} track. In the live product the video and a three-question check open here.
                    </p>
                    <div className="flex flex-wrap gap-2.5">
                      <button type="button" className="btn btn-primary min-h-10 px-4" onClick={() => finish(l.title, l.hours)}>Mark as finished</button>
                      <button type="button" className="btn btn-secondary min-h-10 px-4" onClick={() => setOpen(null)}>Close</button>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </Card>
        <Card title="New-member track">
          <div className="flex flex-col gap-4">
            <Bar label="Onboarding lessons" value={onboarding} max={4} />
            <Bar label="First one-to-ones" value={3} max={3} />
            <Bar label="Profile complete" value={8} max={10} detail="Add your top clients and a gallery" />
          </div>
        </Card>
      </div>
    </>
  );
}
