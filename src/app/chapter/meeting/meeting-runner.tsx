"use client";

import { useEffect, useState } from "react";
import { Avatar, Card, PersonRow } from "@/components/ui";
import { agenda, guests, inrShort } from "@/lib/data";
import { chapterMembers } from "../_data";

const INTRO_SECONDS = 45;
const introIndex = agenda.findIndex((a) => a.item.startsWith("Member introductions"));
const todaysGuests = guests.filter((g) => g.meeting === "18 Dec");
const clock = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

export function MeetingRunner() {
  const [index, setIndex] = useState(0);
  const [left, setLeft] = useState(agenda[0].mins * 60);
  const [running, setRunning] = useState(false);
  const [speaker, setSpeaker] = useState(0);
  const [speakerLeft, setSpeakerLeft] = useState(INTRO_SECONDS);
  const [referrals, setReferrals] = useState(0);
  const [business, setBusiness] = useState(0);
  const [walkIns, setWalkIns] = useState(0);
  const [checkedIn, setCheckedIn] = useState<string[]>([]);

  const onIntros = index === introIndex;

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setLeft((s) => Math.max(0, s - 1));
      if (onIntros) setSpeakerLeft((s) => Math.max(0, s - 1));
    }, 1000);
    return () => clearInterval(id);
  }, [running, onIntros]);

  const go = (i: number) => {
    if (i < 0 || i >= agenda.length) return;
    setIndex(i);
    setLeft(agenda[i].mins * 60);
    setRunning(false);
  };
  const nextSpeaker = () => {
    setSpeaker((s) => Math.min(chapterMembers.length - 1, s + 1));
    setSpeakerLeft(INTRO_SECONDS);
  };
  const resetSpeakers = () => {
    setSpeaker(0);
    setSpeakerLeft(INTRO_SECONDS);
  };

  const current = agenda[index];
  const timeUp = left === 0;
  const guestsPresent = checkedIn.length + walkIns;
  const currentSpeaker = chapterMembers[speaker];

  const counters = [
    { label: "Referrals passed", value: String(referrals), actions: [{ text: "Add 1 referral", short: "+1", run: () => setReferrals((n) => n + 1) }] },
    {
      label: "Closed business", value: inrShort(business),
      actions: [
        { text: "Add 25,000 rupees of closed business", short: "+₹25K", run: () => setBusiness((n) => n + 25000) },
        { text: "Add 1 lakh rupees of closed business", short: "+₹1L", run: () => setBusiness((n) => n + 100000) },
      ],
    },
    { label: "Guests present", value: String(guestsPresent), actions: [{ text: "Add 1 walk-in guest", short: "+1", run: () => setWalkIns((n) => n + 1) }] },
  ];

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
      <div className="flex min-w-0 flex-col gap-6">
        <section aria-label="Current agenda item" className="flex flex-col items-center gap-5 rounded-[14px] bg-navy px-5 py-8 text-center sm:py-12">
          <span className="text-xs font-semibold tracking-[1.4px] text-on-navy uppercase">
            Item {index + 1} of {agenda.length} · {current.mins} minutes
          </span>
          <h2 className="text-[26px] leading-tight font-bold text-white sm:text-[40px] sm:tracking-[-1px]">{current.item}</h2>
          <div
            role="timer" aria-label={`Time left: ${Math.floor(left / 60)} minutes ${left % 60} seconds`}
            className="font-[family-name:var(--font-display)] text-[84px] leading-none font-bold text-white tabular-nums sm:text-[148px]"
          >
            {clock(left)}
          </div>
          <span className={`chip ${timeUp ? "chip-danger" : running ? "chip-success" : "chip-neutral"}`} aria-live="polite">
            {timeUp ? "Time is up" : running ? "Running" : "Paused"}
          </span>
          <div className="flex flex-wrap justify-center gap-2.5">
            <button type="button" className="btn btn-ghost-navy disabled:cursor-not-allowed disabled:opacity-50" onClick={() => go(index - 1)} disabled={index === 0}>
              Previous
            </button>
            <button
              type="button" className="btn min-w-28 bg-white text-navy hover:bg-info-bg disabled:cursor-not-allowed disabled:opacity-50"
              onClick={() => setRunning((r) => !r)} disabled={timeUp}
            >
              {running ? "Pause" : "Start"}
            </button>
            <button type="button" className="btn btn-ghost-navy disabled:cursor-not-allowed disabled:opacity-50" onClick={() => go(index + 1)} disabled={index === agenda.length - 1}>
              Next
            </button>
          </div>
          {index < agenda.length - 1 && (
            <span className="text-sm text-on-navy">Up next: {agenda[index + 1].item}</span>
          )}
        </section>

        <div className="grid gap-4 sm:grid-cols-3">
          {counters.map((c) => (
            <div key={c.label} className="card flex flex-col gap-3 p-5">
              <span className="text-[13px] text-mute">{c.label}</span>
              <span className="font-[family-name:var(--font-display)] text-[40px] leading-none font-bold tabular-nums" aria-live="polite">{c.value}</span>
              <div className="flex flex-wrap gap-2">
                {c.actions.map((a) => (
                  <button key={a.short} type="button" className="btn btn-secondary px-4" aria-label={a.text} onClick={a.run}>
                    {a.short}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <Card
          title="Member introductions"
          action={<span className={`chip ${onIntros ? "chip-success" : "chip-neutral"}`}>{onIntros ? "On the floor now" : "45 seconds each"}</span>}
        >
          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap items-center gap-4 rounded-[10px] bg-soft p-4">
              <Avatar name={currentSpeaker.name} size={56} />
              <div className="flex min-w-[160px] flex-1 flex-col gap-0.5">
                <span className="eyebrow">Speaking · {speaker + 1} of {chapterMembers.length}</span>
                <span className="font-[family-name:var(--font-display)] text-[24px] leading-tight font-bold">{currentSpeaker.name}</span>
                <span className="text-sm text-mute">{currentSpeaker.category} · {currentSpeaker.business}</span>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className="font-[family-name:var(--font-display)] text-[44px] leading-none font-bold tabular-nums" role="timer" aria-label={`${speakerLeft} seconds left for this speaker`}>
                  {clock(speakerLeft)}
                </span>
                {speakerLeft === 0 && <span className="chip chip-danger">Time is up</span>}
              </div>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <button type="button" className="btn btn-primary disabled:cursor-not-allowed disabled:opacity-50" onClick={nextSpeaker} disabled={speaker === chapterMembers.length - 1}>
                Next speaker
              </button>
              <button type="button" className="btn btn-secondary" onClick={resetSpeakers}>Restart order</button>
            </div>
            {!onIntros && (
              <p className="text-[13px] text-mute">The 45-second clock runs with the main timer once the agenda reaches member introductions.</p>
            )}
            <ol className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
              {chapterMembers.map((p, i) => (
                <li key={p.slug} aria-current={i === speaker ? "true" : undefined} className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm ${i === speaker ? "bg-info-bg" : ""}`}>
                  <span className="w-5 text-mute tabular-nums">{i + 1}</span>
                  <span className={`flex-1 ${i === speaker ? "font-semibold text-navy" : i < speaker ? "text-mute" : ""}`}>{p.name}</span>
                  <span className={`chip ${i < speaker ? "chip-success" : i === speaker ? "chip-info" : "chip-neutral"}`}>
                    {i < speaker ? "Done" : i === speaker ? "Speaking" : "Waiting"}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </Card>
      </div>

      <div className="flex flex-col gap-6">
        <Card title="Agenda" pad={false}>
          <ol className="flex flex-col pb-2">
            {agenda.map((a, i) => (
              <li key={a.item}>
                <button
                  type="button" onClick={() => go(i)} aria-current={i === index ? "step" : undefined}
                  className={`flex min-h-12 w-full cursor-pointer items-center gap-3 px-5 py-2 text-left text-sm ${i === index ? "bg-info-bg font-semibold text-navy" : "hover:bg-soft"} ${i < index ? "text-mute" : ""}`}
                >
                  <span className="w-5 tabular-nums">{i + 1}</span>
                  <span className="flex-1">{a.item}</span>
                  {i === index ? <span className="chip chip-info">Now</span> : i < index ? <span className="chip chip-neutral">Done</span> : <span className="text-mute tabular-nums">{a.mins} min</span>}
                </button>
              </li>
            ))}
          </ol>
        </Card>

        <Card title="Guests today" action={<span className="chip chip-neutral">{checkedIn.length} of {todaysGuests.length} checked in</span>}>
          <ul className="flex flex-col gap-4">
            {todaysGuests.map((g) => {
              const here = checkedIn.includes(g.name);
              return (
                <li key={g.name} className="flex flex-col gap-2.5">
                  <PersonRow name={g.name} sub={`${g.category} · invited by ${g.invitedBy}`} right={<span className={`chip ${here ? "chip-success" : "chip-info"}`}>{here ? "Present" : "Registered"}</span>} />
                  <button
                    type="button" className="btn btn-secondary self-start"
                    onClick={() => setCheckedIn((list) => (here ? list.filter((n) => n !== g.name) : [...list, g.name]))}
                  >
                    {here ? "Undo check-in" : "Check in"}
                  </button>
                </li>
              );
            })}
          </ul>
        </Card>
      </div>
    </div>
  );
}
