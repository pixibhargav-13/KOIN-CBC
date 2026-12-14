"use client";

import { Plus } from "lucide-react";
import Link from "next/link";
import { useState, type ReactNode } from "react";

const faqs: { q: string; a: ReactNode }[] = [
  {
    q: "Is KOIN open to my community?",
    a: "Yes. KOIN is open to every business owner, whatever their community, language or background. The only limit is the seat: each chapter admits one member per profession.",
  },
  {
    q: "What does membership cost?",
    a: "There is a one-time joining fee of [JOINING FEE] and an annual membership fee of [ANNUAL FEE], plus a per-meeting fee of [MEETING FEE] towards the venue. The council will confirm the exact amounts before you apply. Your first guest visit is free.",
  },
  {
    q: "What if my profession's seat is already taken?",
    a: (
      <>
        You can join the waitlist for that chapter, or take the open seat in another chapter. The{" "}
        <Link href="/chapters" className="link">chapter finder</Link> shows where your profession is open. Specialists can sit together: an architect and an interior designer hold different seats.
      </>
    ),
  },
  {
    q: "How much time does it take each week?",
    a: "Plan for the 90-minute weekly meeting, one one-to-one with another member (about an hour), and a few minutes to record referrals and closed business in the portal. Allow about three hours a week in all.",
  },
  {
    q: "What if I miss a meeting?",
    a: "You may be absent three times in any six-month period. If you cannot attend, send a substitute, such as a colleague who knows your business, and it does not count as an absence. Arriving late or leaving early counts as half an absence.",
  },
  {
    q: "Can I visit before I decide?",
    a: (
      <>
        Yes. You may attend two meetings as a guest, in the same chapter or in two different ones, before you apply.{" "}
        <Link href="/visit" className="link">Book a guest visit</Link> and the chapter will send you the location on WhatsApp.
      </>
    ),
  },
  {
    q: "How are referrals tracked?",
    a: "The giver records each referral in the member portal in under a minute: who it is for, the contact and what they need. The receiver moves it from New to Contacted, Meeting set, Quote sent and finally Closed or Lost. When it closes, the receiver records the value and says thanks, so the closed business is credited to the member who gave it.",
  },
  {
    q: "How do I join?",
    a: (
      <>
        Visit a chapter as a guest, then <Link href="/apply" className="link">apply for your profession&apos;s seat</Link> with two business references. The chapter&apos;s membership committee checks the seat, calls your references and speaks to you. Once approved you pay the fees and are inducted at a weekly meeting.
      </>
    ),
  },
];

/** Accordion of common questions. One panel open at a time; the first is open to start. */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="flex flex-col gap-3">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className={`card ${isOpen ? "border-hairline-input" : ""}`}>
            <h3 className="font-[family-name:var(--font-display)]">
              <button
                type="button" id={`faq-q-${i}`} aria-expanded={isOpen} aria-controls={`faq-a-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex min-h-[60px] w-full cursor-pointer items-center justify-between gap-4 rounded-[14px] px-5 py-4 text-left text-[17px] font-bold text-ink sm:px-6"
              >
                {f.q}
                <span className={`flex size-8 shrink-0 items-center justify-center rounded-full transition-[transform,background-color] duration-200 ${isOpen ? "rotate-45 bg-navy text-white" : "bg-info-bg text-navy"}`}>
                  <Plus size={18} aria-hidden="true" />
                </span>
              </button>
            </h3>
            <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} hidden={!isOpen} className="pop-in px-5 pb-5 text-[16px] leading-relaxed text-ink-2 sm:px-6 sm:pb-6">
              <p className="max-w-[720px]">{f.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
