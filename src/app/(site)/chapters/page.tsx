import { Armchair, ClipboardCheck, ListChecks, Split } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/motion";
import { CtaBand } from "@/components/site-chrome";
import { PageHero, Photo, SectionHead } from "../parts";
import { ChapterFinder } from "./finder";

export const metadata: Metadata = { title: "Find a chapter" };

const seatRules = [
  { icon: Armchair, title: "One member per profession", text: "A chapter holds 20 to 60 seats. Each seat belongs to one profession, and only one member can hold it." },
  { icon: Split, title: "Specialists sit side by side", text: "Professions are grouped in two levels, so a civil contractor, an interior designer and an architect each hold their own seat." },
  { icon: ClipboardCheck, title: "The committee checks overlaps", text: "When two businesses overlap, the chapter's membership committee decides before an application moves ahead." },
  { icon: ListChecks, title: "Taken seats have a waitlist", text: "If your seat is taken you can join the waitlist, or take the open seat in another chapter the same week." },
];

const facts = [
  { label: "Meeting length", value: "90 minutes" },
  { label: "How often", value: "Every week" },
  { label: "Guest visits", value: "Two, before applying" },
  { label: "Membership term", value: "12 months" },
];

export default function ChaptersPage() {
  return (
    <>
      <PageHero
        eyebrow="Find a chapter" title="See which seats are still open near you."
        image="/images/networking.jpg" alt="A crowd of professionals mingling with drinks in warm light"
        actions={<Link href="/visit" className="btn btn-lg btn-primary">Book a guest visit</Link>}
      >
        <p>
          Every chapter holds one seat per profession. Choose yours to see where the seat is open and where it is already taken, then visit that chapter as a guest.
        </p>
      </PageHero>

      <section className="border-b border-hairline">
        <dl className="wrap grid grid-cols-2 gap-x-6 gap-y-6 py-9 lg:grid-cols-4">
          {facts.map((f, i) => (
            <Reveal key={f.label} delay={i * 80} className="flex flex-col gap-1">
              <dt className="order-2 text-sm text-mute">{f.label}</dt>
              <dd className="font-[family-name:var(--font-display)] text-[22px] font-bold text-navy">{f.value}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      <section>
        <div className="wrap flex flex-col gap-6 py-16 sm:py-24">
          <ChapterFinder
            heading={
              <div className="flex max-w-[600px] flex-col gap-3.5">
                <span className="eyebrow">Chapters</span>
                <h2 className="text-[30px] leading-[1.12] font-bold tracking-[-1px] text-navy sm:text-[40px]">Pick your profession, then pick a morning.</h2>
              </div>
            }
          />
          <p className="text-[13px] text-mute">Chapters, venues and member counts shown here are sample data for this demo.</p>
        </div>
      </section>

      <section className="overflow-x-clip bg-soft">
        <div className="wrap grid items-center gap-x-14 gap-y-12 py-16 sm:py-24 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <Reveal from="left">
            <figure className="flex flex-col gap-2.5">
              <Photo src="/images/business-card.jpg" alt="Close-up of two people exchanging a business card" sizes="(min-width: 1024px) 500px, 100vw" className="aspect-[4/3] rounded-3xl" />
              <figcaption className="text-xs text-mute">Stock photo for illustration.</figcaption>
            </figure>
          </Reveal>
          <div className="flex flex-col gap-8">
            <SectionHead eyebrow="How seats work" title="Your seat is yours alone.">
              <p>Seat exclusivity is the rule that makes a chapter work. Because nobody else in the room does what you do, every member can recommend you without hesitation.</p>
            </SectionHead>
            <ul className="grid gap-4 sm:grid-cols-2">
              {seatRules.map((r, i) => (
                <li key={r.title}>
                  <Reveal delay={i * 80} className="h-full">
                    <div className="card card-hover flex h-full flex-col gap-3 p-5">
                      <span className="flex size-10 items-center justify-center rounded-xl bg-info-bg text-navy"><r.icon size={20} aria-hidden="true" /></span>
                      <h3 className="text-[17px] font-bold">{r.title}</h3>
                      <p className="text-[15px] leading-relaxed text-ink-2">{r.text}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
