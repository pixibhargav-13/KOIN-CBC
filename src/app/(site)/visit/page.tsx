import { Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Reveal } from "@/components/motion";
import { PageHero, Photo } from "../parts";
import { VisitForm } from "./visit-form";

export const metadata: Metadata = { title: "Book a guest visit" };

const steps = [
  { title: "We confirm on WhatsApp", text: "You get the venue location and the name of the guest host who will meet you at the door." },
  { title: "Arrive 15 minutes early", text: "Open networking comes first. Bring business cards and meet members before the meeting starts." },
  { title: "Watch the full 90 minutes", text: "You introduce your business briefly, then see referrals and closed business pass across the room." },
  { title: "Decide in your own time", text: "You may visit twice. If the chapter suits you and your seat is open, apply the same day." },
];

const reassure = ["Your first visit is free", "Nothing to sign on the day", "Nobody will ask you to sell"];

export default function VisitPage() {
  return (
    <>
      <PageHero
        eyebrow="Guest visit" title="Sit in on a meeting before you decide anything."
        image="/images/team-laughing.jpg" alt="Three colleagues standing together and laughing, holding papers"
      >
        <p>First visit is free, and you may visit twice before applying. Pick a chapter and a date; we will send the location on WhatsApp.</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 pt-4 text-sm text-ink-2">
          {reassure.map((t) => (
            <li key={t} className="flex items-center gap-2"><Check size={16} className="text-success" aria-hidden="true" />{t}</li>
          ))}
        </ul>
      </PageHero>
      <section>
        <div className="wrap grid items-start gap-10 py-14 sm:py-20 lg:grid-cols-[minmax(0,1fr)_400px]">
          <div className="flex flex-col gap-4">
            <h2 className="text-[24px] font-bold text-navy">Book your visit</h2>
            <Suspense fallback={<div className="card p-8 text-[15px] text-mute">Loading the booking form…</div>}>
              <VisitForm />
            </Suspense>
            <p className="text-sm text-mute">
              Not sure which chapter? <Link href="/chapters" className="link">Check where your profession&apos;s seat is open</Link>.
            </p>
          </div>

          <Reveal from="right">
            <aside className="card flex flex-col overflow-hidden" aria-labelledby="visit-steps">
              <Photo src="/images/one-to-one.jpg" alt="A man and a woman talking over coffee on a sofa" sizes="(min-width: 1024px) 400px, 100vw" className="aspect-[16/10]" />
              <div className="flex flex-col gap-5 p-6">
                <h2 id="visit-steps" className="text-[20px] font-bold text-navy">What happens on your visit</h2>
                <ol className="flex flex-col gap-5">
                  {steps.map((s, i) => (
                    <li key={s.title} className="flex gap-3.5">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-info-bg text-sm font-semibold text-navy">{i + 1}</span>
                      <div className="flex flex-col gap-1">
                        <h3 className="font-[family-name:var(--font-sans)] text-[15px] font-semibold">{s.title}</h3>
                        <p className="text-sm leading-relaxed text-ink-2">{s.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <p className="text-xs text-mute">Stock photo for illustration.</p>
              </div>
            </aside>
          </Reveal>
        </div>
      </section>
    </>
  );
}
