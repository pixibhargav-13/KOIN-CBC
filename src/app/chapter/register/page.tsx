import type { Metadata } from "next";
import { Card, PageHeader, PersonRow } from "@/components/ui";
import { meetings } from "@/lib/data";
import { chapterMembers } from "../_data";
import { RegisterBoard } from "./register-board";

export const metadata: Metadata = { title: "Chapter register" };

const ALLOWED = 3;

export default function RegisterPage() {
  const meeting = meetings[1];
  const byAbsences = [...chapterMembers].sort((a, b) => b.absences - a.absences);
  return (
    <>
      <PageHeader title="Chapter register" sub={`Meeting of ${meeting.day}, ${meeting.date} · Feature presentation: ${meeting.feature}`} />

      <RegisterBoard />

      <Card title="Absences this half-year" action={<span className="text-[13px] text-mute">{ALLOWED} allowed in 6 months</span>}>
        <ul className="grid gap-x-8 gap-y-4 md:grid-cols-2">
          {byAbsences.map((p) => {
            const state = p.absences > ALLOWED ? "Over the limit" : p.absences === ALLOWED ? "At the limit" : "Within limit";
            const tone = p.absences > ALLOWED ? "chip-danger" : p.absences === ALLOWED ? "chip-warning" : "chip-neutral";
            return (
              <li key={p.slug} className="flex flex-col gap-2">
                <PersonRow
                  name={p.name}
                  sub={`${p.absences} of ${ALLOWED} used · ${p.attendance}% attendance`}
                  right={<span className={`chip ${tone}`}>{state}</span>}
                />
                <div className="ml-[52px] h-2 overflow-hidden rounded-full bg-neutral-bg" aria-hidden="true">
                  <div
                    className={`h-full rounded-full ${p.absences > ALLOWED ? "bg-danger" : p.absences === ALLOWED ? "bg-warning" : "bg-navy"}`}
                    style={{ width: `${Math.min(100, (p.absences / ALLOWED) * 100)}%` }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
        <p className="mt-5 text-[13px] text-mute">
          A late arrival or early exit counts as half an absence. A substitute counts as no absence. Medical leave needs Membership committee approval.
        </p>
      </Card>
    </>
  );
}
