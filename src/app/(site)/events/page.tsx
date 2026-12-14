import { CalendarDays, MapPin, Users } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/motion";
import { CtaBand } from "@/components/site-chrome";
import { Status } from "@/components/ui";
import { events, inr } from "@/lib/data";
import { Photo, SectionHead } from "../parts";
import { EventCalendar } from "./calendar";

export const metadata: Metadata = { title: "Events" };

const featured = events[0];

const kinds = [
  { type: "Culture", image: "/images/festival.jpg", alt: "Lit clay diyas on a tray with marigold petals", text: "Festivals, family evenings and the annual awards night. Spouses and children are part of the council." },
  { type: "Business", image: "/images/workshop.jpg", alt: "A man standing in a metal fabrication workshop", text: "Factory visits, business showcases and inter-chapter meets where members see each other's work first hand." },
  { type: "Learning", image: "/images/presentation.jpg", alt: "A man presenting to about thirty seated attendees, seen from the back of the room", text: "Workshops on tax, finance, marketing and referrals. Each one counts towards your learning hours." },
];

export default function EventsPage() {
  return (
    <>
      <section className="bg-soft">
        <div className="wrap flex flex-col gap-8 py-12 sm:py-16">
          <div className="page-in flex flex-col gap-4">
            <span className="eyebrow">Council calendar</span>
            <h1 className="max-w-[780px] text-[36px] leading-[1.08] font-bold tracking-[-1.2px] text-navy sm:text-[48px]">Culture and business, in one calendar.</h1>
            <p className="max-w-[640px] text-[17px] leading-relaxed text-ink-2">
              Awards nights, family evenings, factory visits and learning sessions across every chapter. Dates and venues are confirmed by the council.
            </p>
          </div>

          <Reveal from="scale">
            <article className="relative isolate flex min-h-[440px] flex-col justify-end overflow-hidden rounded-3xl bg-navy-deep sm:min-h-[480px]">
              <Image src="/images/awards-night.jpg" alt="A dark ballroom with chandeliers, stage lights and guests seated at round tables" fill preload sizes="(min-width: 1200px) 1136px, 100vw" className="kenburns -z-20 object-cover" />
              <div className="absolute inset-0 -z-10 bg-navy-deep/75" aria-hidden="true" />
              <div className="flex flex-wrap items-end justify-between gap-8 p-6 sm:p-10">
                <div className="flex min-w-0 flex-col gap-3.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="chip bg-white text-navy">Featured event</span>
                    <Status>{featured.type}</Status>
                  </div>
                  <h2 className="text-[30px] leading-[1.1] font-bold tracking-[-1px] text-white sm:text-[44px]">{featured.title}</h2>
                  <p className="max-w-[560px] text-[16px] leading-relaxed text-[#dbe4f2]">
                    One evening a year when every chapter sits together with their families, and the council recognises the members who gave the most.
                  </p>
                  <ul className="flex flex-wrap gap-x-7 gap-y-2 pt-1 text-sm text-white">
                    <li className="flex items-center gap-2"><CalendarDays size={16} className="text-on-navy" aria-hidden="true" />{featured.date}</li>
                    <li className="flex items-center gap-2"><MapPin size={16} className="text-on-navy" aria-hidden="true" />{featured.place}</li>
                    <li className="flex items-center gap-2"><Users size={16} className="text-on-navy" aria-hidden="true" />{featured.who}</li>
                  </ul>
                </div>
                <div className="flex flex-col gap-2">
                  <a href="#calendar" className="btn btn-lg btn-gold">Register below</a>
                  <span className="text-[13px] text-on-navy">{inr(featured.fee)} a pass · {featured.seats - featured.booked} of {featured.seats} seats left</span>
                </div>
              </div>
            </article>
          </Reveal>
          <p className="-mt-4 text-xs text-mute">Stock photo for illustration. Event details and seat counts are sample data; dates and venues are to be confirmed.</p>
        </div>
      </section>

      <section id="calendar" className="scroll-mt-20">
        <div className="wrap flex flex-col gap-10 py-14 sm:py-20">
          <SectionHead eyebrow="Upcoming" title="Everything on the council calendar." />
          <EventCalendar />
        </div>
      </section>

      <section className="bg-soft">
        <div className="wrap flex flex-col gap-12 py-16 sm:py-24">
          <SectionHead eyebrow="Three kinds of events" title="Why the calendar is not only meetings.">
            <p>People send work to people they know well. The calendar is built so members meet each other&apos;s families, see each other&apos;s factories and learn together.</p>
          </SectionHead>
          <ul className="grid gap-5 md:grid-cols-3">
            {kinds.map((k, i) => (
              <li key={k.type}>
                <Reveal delay={i * 100} className="h-full">
                  <article className="card card-hover flex h-full flex-col overflow-hidden">
                    <Photo src={k.image} alt={k.alt} sizes="(min-width: 768px) 380px, 100vw" className="aspect-[3/2]" />
                    <div className="flex flex-col gap-3 p-6">
                      <span className="self-start"><Status>{k.type}</Status></span>
                      <p className="text-[15px] leading-relaxed text-ink-2">{k.text}</p>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
          <p className="text-xs text-mute">Stock photos for illustration.</p>
        </div>
      </section>

      <CtaBand title="Events are better with a seat." text="Visit a chapter as a guest this week and meet the members who host these." />
    </>
  );
}
