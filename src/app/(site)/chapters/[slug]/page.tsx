import { ArrowLeft, CalendarDays, Clock, DoorOpen, IdCard, MapPin, Mic, UserCheck } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Avatar, PersonRow, StatGrid, StatTile } from "@/components/ui";
import { chapterBySlug, chapters, inrShort, membersOf } from "@/lib/data";
import { Reveal } from "@/components/motion";
import { AgendaTimeline, h2Class, Photo, SectionHead } from "../../parts";

const guestSteps = [
  { icon: DoorOpen, title: "Arrive 15 minutes early", text: "The guest host meets you at the door, checks you in and introduces you to members who should know you." },
  { icon: IdCard, title: "Bring business cards", text: "Open networking comes first. Expect to exchange cards with most of the room before the meeting starts." },
  { icon: Mic, title: "Introduce your business", text: "Guests get a short slot to say their name, business and profession. Nobody will ask you to sell." },
  { icon: UserCheck, title: "Stay ten minutes after", text: "The guest host explains how seats, fees and applications work, and answers your questions privately." },
];

export function generateStaticParams() {
  return chapters.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/chapters/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return { title: chapterBySlug(slug)?.name ?? "Chapter" };
}

export default async function ChapterPage({ params }: PageProps<"/chapters/[slug]">) {
  const { slug } = await params;
  const chapter = chapterBySlug(slug);
  if (!chapter) notFound();

  const people = membersOf(chapter.slug);
  const leaders = people.filter((p) => p.role);
  const visitHref = `/visit?chapter=${chapter.slug}`;

  return (
    <>
      <section className="bg-soft">
        <div className="wrap py-6 sm:py-8">
          <div className="relative isolate flex min-h-[420px] flex-col justify-end overflow-hidden rounded-3xl bg-navy-deep sm:min-h-[460px]">
            <Image src="/images/presentation.jpg" alt="A man presenting to about thirty seated attendees, seen from the back of the room" fill preload sizes="(min-width: 1200px) 1136px, 100vw" className="kenburns -z-20 object-cover" />
            <div className="absolute inset-0 -z-10 bg-navy-deep/80" aria-hidden="true" />
            <div className="page-in flex flex-wrap items-end justify-between gap-8 p-6 sm:p-10">
              <div className="flex min-w-0 flex-col gap-4">
                <Link href="/chapters" className="inline-flex min-h-11 items-center gap-1.5 self-start text-sm font-semibold text-white hover:underline"><ArrowLeft size={16} aria-hidden="true" />All chapters</Link>
                <span className="eyebrow text-on-navy">{chapter.city} · since {chapter.founded}</span>
                <h1 className="text-[36px] leading-[1.08] font-bold tracking-[-1.2px] text-white sm:text-[52px]">{chapter.name}</h1>
                <dl className="flex flex-wrap gap-x-9 gap-y-4 text-[15px] text-white">
                  <div className="flex items-center gap-2.5">
                    <CalendarDays size={18} className="text-on-navy" aria-hidden="true" />
                    <div className="flex flex-col"><dt className="text-[13px] text-on-navy">Meets every</dt><dd className="font-semibold">{chapter.day}</dd></div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock size={18} className="text-on-navy" aria-hidden="true" />
                    <div className="flex flex-col"><dt className="text-[13px] text-on-navy">Time</dt><dd className="font-semibold">{chapter.time}</dd></div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <MapPin size={18} className="text-on-navy" aria-hidden="true" />
                    <div className="flex flex-col"><dt className="text-[13px] text-on-navy">Venue</dt><dd className="font-semibold">{chapter.venue}, {chapter.area}</dd></div>
                  </div>
                </dl>
              </div>
              <div className="flex flex-col gap-2">
                <Link href={visitHref} className="btn btn-lg btn-gold">Book a guest visit</Link>
                <span className="text-[13px] text-on-navy">Your first visit is free.</span>
              </div>
            </div>
          </div>
          <p className="pt-2.5 text-xs text-mute">Stock photo for illustration. Chapter details and figures on this page are sample data.</p>
        </div>
      </section>

      <section>
        <div className="wrap flex flex-col gap-8 py-16 sm:py-24">
          <SectionHead eyebrow="The chapter in numbers" title="What this room is worth to its members." />
          <Reveal>
          <StatGrid>
            <StatTile label="Members" value={String(chapter.members)} note={`${chapter.seats - chapter.members} of ${chapter.seats} seats open`} />
            <StatTile label="Referrals, last 6 months" value={chapter.referrals6m.toLocaleString("en-IN")} note="Passed between members" />
            <StatTile label="Business passed, last 6 months" value={inrShort(chapter.business6m)} note="Closed business thanked" />
            <StatTile label="Attendance" value={`${chapter.attendance}%`} note="Weekly average" tone="success" />
          </StatGrid>
          </Reveal>
        </div>
      </section>

      <section className="bg-soft">
        <div className="wrap grid items-start gap-x-14 gap-y-10 py-16 sm:py-24 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div className="flex flex-col gap-6 lg:sticky lg:top-28">
            <SectionHead eyebrow="Meeting day" title={`${chapter.day} morning, minute by minute.`}>
              <p>The agenda is the same every week, so members and guests always know what comes next. The meeting ends at 9:00 sharp.</p>
            </SectionHead>
            <Link href={visitHref} className="btn btn-primary self-start">Sit in on a meeting</Link>
          </div>
          <div className="card p-5 sm:p-8">
            <AgendaTimeline compact />
          </div>
        </div>
      </section>

      <section className="overflow-x-clip">
        <div className="wrap grid items-center gap-x-14 gap-y-12 py-16 sm:py-24 lg:grid-cols-2">
          <div className="flex flex-col gap-8">
            <SectionHead eyebrow="Visiting as a guest" title="What to expect on your first morning." />
            <ol className="flex flex-col gap-4">
              {guestSteps.map((g, i) => (
                <li key={g.title}>
                  <Reveal delay={i * 80}>
                    <div className="flex gap-4">
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-info-bg text-navy"><g.icon size={20} aria-hidden="true" /></span>
                      <div className="flex flex-col gap-1">
                        <h3 className="text-[17px] font-bold">{g.title}</h3>
                        <p className="text-[15px] leading-relaxed text-ink-2">{g.text}</p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
          <Reveal from="right">
            <figure className="flex flex-col gap-2.5">
              <Photo src="/images/handshake.jpg" alt="Two men shaking hands, one of them smiling" sizes="(min-width: 1024px) 560px, 100vw" className="aspect-[4/3] rounded-3xl" />
              <figcaption className="text-xs text-mute">Stock photo for illustration.</figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <section className="bg-soft">
        <div className="wrap flex flex-col gap-8 py-16 sm:py-24">
          <SectionHead eyebrow="Leadership team" title="The members who run the chapter this term." />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {leaders.map((p) => (
              <li key={p.slug} className="card card-hover flex flex-col gap-3 p-5">
                <span className="chip chip-info self-start">{p.role}</span>
                <PersonRow name={p.name} sub={`${p.business} · ${p.category}`} />
                <Link href={`/members/${p.slug}`} className="link inline-flex min-h-11 items-center text-sm" aria-label={`View profile of ${p.name}`}>
                  View profile →
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section>
        <div className="wrap flex flex-col gap-8 py-16 sm:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="flex max-w-[640px] flex-col gap-3.5">
              <span className="eyebrow">Members</span>
              <h2 className={h2Class}>One owner per profession.</h2>
              <p className="text-[15px] text-mute">Showing {people.length} of {chapter.members} members in this sample.</p>
            </div>
            <Link href="/members" className="link text-sm">Open the full directory →</Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {people.map((p) => (
              <li key={p.slug}>
                <Link href={`/members/${p.slug}`} className="card card-hover flex h-full items-center gap-3.5 p-5">
                  <Avatar name={p.name} size={44} />
                  <span className="flex min-w-0 flex-col gap-0.5">
                    <span className="text-[15px] font-semibold">{p.name}</span>
                    <span className="text-[13px] text-mute">{p.business}</span>
                    <span className="text-[13px] text-ink-2">{p.category}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-soft">
        <div className="wrap flex flex-col gap-8 py-16 sm:py-24">
          <div className="flex max-w-[640px] flex-col gap-3.5">
            <span className="eyebrow">Open categories</span>
            <h2 className={h2Class}>Seats this chapter is looking to fill.</h2>
            <p className="text-[17px] leading-relaxed text-ink-2">
              If your profession is on this list, the seat is yours to apply for. If it is not, you can still visit and join the waitlist.
            </p>
          </div>
          <ul className="flex flex-wrap gap-2.5">
            {chapter.openCategories.map((c) => (
              <li key={c} className="chip chip-success px-3.5 py-2 text-[13px]">{c}</li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3">
            <Link href={visitHref} className="btn btn-lg btn-primary">Book a guest visit</Link>
            <Link href="/apply" className="btn btn-lg btn-outline">Apply for a seat</Link>
          </div>
        </div>
      </section>
    </>
  );
}
