import {
  Armchair, ArrowRight, BadgeIndianRupee, BookOpen, Briefcase, CalendarClock, CalendarDays, Check, Factory, Gauge,
  Handshake, IdCard, QrCode, Send, Store, Users,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CountUp, Marquee, Reveal } from "@/components/motion";
import { CtaBand } from "@/components/site-chrome";
import { ArrowLink, Avatar, Logo, ScoreRing, Status, TierChip } from "@/components/ui";
import { categoryTree, events, me, referrals } from "@/lib/data";
import { ChapterFinder } from "./chapters/finder";
import { Faq } from "./faq";
import { AgendaTimeline, h2Class, Photo, SectionHead } from "./parts";

export const metadata: Metadata = {
  title: { absolute: "KOIN · Culture & Business Council" },
};

const display = "font-[family-name:var(--font-display)]";

// Real council figures are not known yet. These stay as bracketed placeholders until the client supplies them.
const proof = [
  { value: "[120+]", label: "business owners with a seat" },
  { value: "[4]", label: "chapters meeting every week" },
  { value: "[₹00 Cr]", label: "business passed between members" },
  { value: "[0,000]", label: "referrals given since [YEAR]" },
];

const professions = categoryTree.flatMap((g) => g.items);

const habits = [
  {
    icon: Armchair, title: "One seat per profession",
    text: "Each chapter admits one architect, one chartered accountant, one printer. Nobody in the room competes with you, so members can speak openly about their clients and their plans.",
    points: ["Your category is locked to you for the full term", "Specialists hold separate seats", "A membership committee settles overlaps"],
    image: "/images/business-card.jpg", alt: "Close-up of two people exchanging a business card",
  },
  {
    icon: CalendarClock, title: "Meet every week",
    text: "A 90-minute structured meeting on the same day, at the same time and venue. Each member says what they do and exactly who they want to meet this week.",
    points: ["Starts at 7:30 AM, ends before your work day", "Send a substitute if you cannot attend", "Guests are welcome, twice"],
    image: "/images/team-laughing.jpg", alt: "Three colleagues standing together and laughing, holding papers",
  },
  {
    icon: Handshake, title: "Give before you get",
    text: "Members pass qualified referrals and sit down one-to-one to learn each other's business properly. A referral is a real introduction to someone who expects the call.",
    points: ["One one-to-one a week builds real knowledge", "Every referral is recorded, not just mentioned", "Ask the whole chapter for an introduction"],
    image: "/images/one-to-one.jpg", alt: "A man and a woman talking over coffee on a sofa",
  },
  {
    icon: BadgeIndianRupee, title: "Say thank you in rupees",
    text: "When a referral closes, the receiver records its value and says thanks to the member who gave it. Every chapter knows exactly what it is worth to its members.",
    points: ["Closed business is credited to the giver", "New and repeat business are counted separately", "Chapter totals are visible to every member"],
    image: "/images/handshake.jpg", alt: "Two men shaking hands, one of them smiling",
  },
];

const benefits = [
  { icon: Send, title: "Referral tracking", text: "Give a referral in under a minute and follow it from New to Closed. Nothing is lost in a WhatsApp group." },
  { icon: BadgeIndianRupee, title: "Closed business in rupees", text: "Say thanks with a value when work closes, so you can see what your seat returns." },
  { icon: Users, title: "One-to-ones", text: "The portal suggests who to meet next and keeps your notes from each one-to-one." },
  { icon: Gauge, title: "KOIN Score", text: "One number out of 100 that shows how much you give, with the next easiest step to raise it." },
  { icon: QrCode, title: "QR check-in", text: "Scan at the door. Attendance, guests and substitutes reach the chapter register without paper." },
  { icon: IdCard, title: "Digital business card", text: "A public profile with your services, ideal referral and a QR code anyone can scan." },
  { icon: BookOpen, title: "Learning", text: "Short lessons on introductions, referrals and one-to-ones. Learning hours are credited automatically." },
  { icon: CalendarDays, title: "Events", text: "Awards nights, festivals, factory visits and workshops. Register yourself and your family in two taps." },
];

const myReferrals = referrals.filter((r) => r.to === me.name).slice(0, 4);

const tiers = [
  { score: 90, range: "85 and above", text: "Members the chapter leans on. Often asked to lead." },
  { score: 75, range: "70 to 84", text: "Consistently active every single week." },
  { score: 60, range: "50 to 69", text: "Taking part, with room to give more." },
  { score: 40, range: "Below 50", text: "Getting started, or in need of a push." },
];

const weights = [
  { label: "Referrals given", points: 25, full: "Full marks at 1.25 a week" },
  { label: "One-to-ones", points: 20, full: "Full marks at 1 a week" },
  { label: "Guests invited", points: 20, full: "Full marks at 5 in six months" },
  { label: "Attendance", points: 15, full: "Full marks at 95% or better" },
  { label: "Learning hours", points: 10, full: "Full marks at 0.5 a week" },
  { label: "Closed business thanked", points: 5, full: "Banded by amount" },
  { label: "Sponsoring a new member", points: 5, full: "Full marks at 1 in six months" },
];

const audiences = [
  {
    icon: Briefcase, title: "Service professionals",
    text: "Architects, chartered accountants, lawyers, doctors, designers and advisors whose work comes from being recommended by someone the client already trusts.",
    image: "/images/owner-woman.jpg", alt: "A woman business owner smiling at her desk",
  },
  {
    icon: Factory, title: "Traders and manufacturers",
    text: "Owners in textiles, packaging, chemicals, fabrication and logistics who want steady introductions to buyers, suppliers and other owners in their city.",
    image: "/images/textile-floor.jpg", alt: "A woman reviewing swatch books on a textile factory floor",
  },
  {
    icon: Store, title: "Shop owners and retailers",
    text: "Established outlets, clinics, studios and agencies that grow by word of mouth and want that word of mouth to be organised, weekly and measured.",
    image: "/images/owner-shop.jpg", alt: "A grey-bearded shopkeeper smiling inside his shoe shop",
  },
];

export default function HomePage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="overflow-x-clip bg-soft">
        <div className="wrap grid items-center gap-x-14 gap-y-12 py-14 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)] lg:py-24">
          <div className="page-in flex min-w-0 flex-col gap-6">
            <span className="eyebrow">Culture &amp; Business Council</span>
            <h1 className="text-[40px] leading-[1.04] font-bold tracking-[-1.2px] text-navy sm:text-[60px] sm:tracking-[-1.8px]">
              Business grows where trust is given first.
            </h1>
            <p className="max-w-[520px] text-[17px] leading-[1.55] text-ink-2 sm:text-[19px]">
              KOIN is a council of business owners who meet every week, hold one seat per profession, and send each other work they would stake their name on.
            </p>
            <div className="flex flex-wrap gap-3.5 pt-2">
              <Link href="/visit" className="btn btn-lg btn-primary">Visit a chapter as a guest <ArrowRight size={18} aria-hidden="true" /></Link>
              <Link href="/signup" className="btn btn-lg btn-outline">Create an account</Link>
            </div>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-2">
              {["Your first visit is free", "Open to every business owner", "One seat per profession"].map((t) => (
                <li key={t} className="flex items-center gap-2"><Check size={16} className="text-success" aria-hidden="true" />{t}</li>
              ))}
            </ul>
          </div>

          <div className="flex min-w-0 flex-col gap-3">
            <div className="relative sm:mb-9">
              <Reveal from="scale">
                <Photo
                  src="/images/hero-meeting.jpg" alt="A team of six around a table applauding a woman standing at the head of the room"
                  zoom preload sizes="(min-width: 1024px) 580px, 100vw" className="aspect-[4/3] rounded-3xl shadow-[0_18px_40px_rgba(11,42,91,0.12)]"
                />
              </Reveal>
              <span className="absolute top-3 left-3 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-[13px] font-semibold text-ink shadow-[0_6px_18px_rgba(11,42,91,0.14)] sm:top-4 sm:left-4">
                <span className="pulse-dot size-2 rounded-full bg-success" aria-hidden="true" />
                38 of 41 present this week
              </span>

              <div className="relative z-10 -mt-8 flex flex-col gap-3 px-3 sm:static sm:mt-0 sm:px-0">
                <Reveal delay={250} className="sm:absolute sm:-bottom-9 sm:-left-5 sm:w-[290px] lg:-left-8">
                  <div className="float-a card flex items-center gap-3 p-3.5 shadow-[0_14px_32px_rgba(11,42,91,0.14)]">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-info-bg text-navy"><Send size={18} aria-hidden="true" /></span>
                    <span className="flex min-w-0 flex-col gap-0.5">
                      <span className="text-xs font-semibold text-mute">Referral received</span>
                      <span className="text-sm leading-snug font-semibold">Clinic interior, 1,400 sq ft</span>
                      <span className="text-xs text-mute">From Amit Patel · just now</span>
                    </span>
                    <span className="chip chip-warning ml-auto">New</span>
                  </div>
                </Reveal>
                <Reveal delay={450} className="sm:absolute sm:top-16 sm:-right-4 sm:w-[250px]">
                  <div className="float-b card flex items-center gap-3 p-3.5 shadow-[0_14px_32px_rgba(11,42,91,0.14)]">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gold-soft text-gold-ink"><BadgeIndianRupee size={20} aria-hidden="true" /></span>
                    <span className="flex min-w-0 flex-col gap-0.5">
                      <span className="text-xs font-semibold text-mute">Closed business thanked</span>
                      <span className={`${display} text-[22px] leading-none font-bold tabular-nums`}>₹2.1L</span>
                      <span className="text-xs text-mute">Neha Joshi said thanks</span>
                    </span>
                  </div>
                </Reveal>
              </div>
            </div>
            <p className="text-xs text-mute sm:text-right">Stock photo. The cards show the member portal with sample data.</p>
          </div>
        </div>
      </section>

      {/* 2. Trust strip (placeholders until real figures are supplied) */}
      <section className="border-b border-hairline">
        <dl className="wrap grid grid-cols-2 gap-x-6 gap-y-8 py-11 lg:grid-cols-4">
          {proof.map((p, i) => (
            <Reveal key={p.label} delay={i * 90} className="flex flex-col gap-1.5">
              <dt className="order-2 text-sm text-mute">{p.label}</dt>
              <dd className={`${display} text-[28px] font-bold text-navy sm:text-[34px]`}>{p.value}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      {/* 3. Professions marquee */}
      <section className="bg-white">
        <div className="flex flex-col gap-6 py-12 sm:py-14">
          <div className="wrap flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
            <div className="flex flex-col gap-1.5">
              <span className="eyebrow">{professions.length} professions in the category list</span>
              <p className={`${display} text-[22px] leading-tight font-bold text-navy sm:text-[26px]`}>One seat each. Is yours still open?</p>
            </div>
            <ArrowLink href="/chapters">Check your profession</ArrowLink>
          </div>
          <Marquee items={professions} />
        </div>
      </section>

      {/* 4. How KOIN works */}
      <section id="how" className="scroll-mt-20 overflow-x-clip border-t border-hairline">
        <div className="wrap flex flex-col gap-14 py-16 sm:gap-20 sm:py-24">
          <SectionHead eyebrow="How KOIN works" title="Four habits, repeated every week.">
            <p>There is no secret. A chapter works because the same people keep four simple promises to each other, week after week.</p>
          </SectionHead>
          <ol className="flex flex-col gap-14 sm:gap-20">
            {habits.map((h, i) => (
              <li key={h.title} className="grid items-center gap-x-14 gap-y-7 lg:grid-cols-2">
                <Reveal from={i % 2 ? "right" : "left"} className={i % 2 ? "lg:order-2" : ""}>
                  <Photo src={h.image} alt={h.alt} sizes="(min-width: 1024px) 560px, 100vw" className="aspect-[4/3] rounded-3xl" />
                </Reveal>
                <Reveal from={i % 2 ? "left" : "right"} delay={100} className="flex flex-col gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="flex size-12 items-center justify-center rounded-[14px] bg-info-bg text-navy"><h.icon size={24} aria-hidden="true" /></span>
                    <span className={`${display} text-[15px] font-extrabold text-mute`}>Habit 0{i + 1}</span>
                  </div>
                  <h3 className="text-[26px] leading-tight font-bold tracking-[-0.5px] sm:text-[30px]">{h.title}</h3>
                  <p className="max-w-[520px] text-[17px] leading-relaxed text-ink-2">{h.text}</p>
                  <ul className="flex flex-col gap-2.5 pt-1">
                    {h.points.map((p) => (
                      <li key={p} className="flex items-start gap-2.5 text-[15px] text-ink">
                        <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-success-bg text-success"><Check size={13} strokeWidth={3} aria-hidden="true" /></span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. The meeting, minute by minute */}
      <section id="meeting" className="scroll-mt-20 bg-soft">
        <div className="wrap grid items-start gap-x-14 gap-y-10 py-16 sm:py-24 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div className="flex flex-col gap-8 lg:sticky lg:top-28">
            <SectionHead eyebrow="The weekly meeting" title="A Thursday morning, minute by minute.">
              <p>Ninety minutes, the same agenda every week. You are back at your desk by half past nine, usually with a referral to follow up.</p>
            </SectionHead>
            <Reveal from="scale">
              <figure className="flex flex-col gap-2.5">
                <Photo src="/images/presentation.jpg" alt="A man presenting to about thirty seated attendees, seen from the back of the room" sizes="(min-width: 1024px) 500px, 100vw" className="aspect-[3/2] rounded-3xl" />
                <figcaption className="text-xs text-mute">Stock photo for illustration.</figcaption>
              </figure>
            </Reveal>
          </div>
          <div className="card p-5 sm:p-8">
            <AgendaTimeline />
          </div>
        </div>
      </section>

      {/* 6. What you get as a member */}
      <section id="benefits" className="scroll-mt-20">
        <div className="wrap flex flex-col gap-12 py-16 sm:py-24">
          <SectionHead eyebrow="What you get as a member" title="A seat in the room, and the tools to make it count.">
            <p>Membership comes with the KOIN member portal, on the web and on your phone. Recording your week takes minutes.</p>
          </SectionHead>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b, i) => (
              <li key={b.title}>
                <Reveal delay={(i % 4) * 80} className="h-full">
                  <div className="card card-hover flex h-full flex-col gap-3.5 p-6">
                    <span className="flex size-11 items-center justify-center rounded-xl bg-info-bg text-navy"><b.icon size={22} aria-hidden="true" /></span>
                    <h3 className="text-[18px] font-bold">{b.title}</h3>
                    <p className="text-[15px] leading-relaxed text-ink-2">{b.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. Member portal showcase */}
      <section id="portal" className="scroll-mt-20 overflow-x-clip bg-navy">
        <div className="wrap flex flex-col gap-10 py-16 sm:py-24">
          <Reveal className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
            <div className="flex max-w-[640px] flex-col gap-3.5">
              <span className="eyebrow text-on-navy">The member portal</span>
              <h2 className="text-[30px] leading-[1.12] font-bold tracking-[-1px] text-white sm:text-[40px]">Whatever needs you is at the top.</h2>
              <p className="text-[17px] leading-relaxed text-[#c9d5e8]">
                Open the portal and see the referrals waiting on you, your KOIN Score and this week&apos;s meeting. Every action is built to finish with one thumb.
              </p>
            </div>
            <Link href="/login" className="btn btn-lg btn-gold">See it live <ArrowRight size={18} aria-hidden="true" /></Link>
          </Reveal>

          <Reveal from="scale">
            <figure className="flex flex-col gap-4">
              <div className="overflow-hidden rounded-[18px] border border-white/10 bg-white shadow-[0_30px_70px_rgba(4,16,38,0.45)]">
                <div className="flex items-center gap-3 border-b border-hairline bg-soft px-4 py-3">
                  <span className="flex gap-1.5" aria-hidden="true">
                    <span className="size-2.5 rounded-full bg-hairline-input" />
                    <span className="size-2.5 rounded-full bg-hairline-input" />
                    <span className="size-2.5 rounded-full bg-hairline-input" />
                  </span>
                  <span className="mx-auto w-full max-w-[340px] truncate rounded-full border border-hairline bg-white px-4 py-1 text-center text-xs text-mute">KOIN member portal · Dashboard</span>
                  <span className="chip chip-info hidden sm:inline-flex">Sample data</span>
                </div>
                <div className="grid md:grid-cols-[190px_minmax(0,1fr)]">
                  <div className="hidden flex-col gap-1 bg-navy p-4 md:flex" aria-hidden="true">
                    <span className="pb-4"><Logo onNavy size={18} /></span>
                    {["Dashboard", "Referrals", "Closed business", "One-to-ones", "Meetings", "KOIN Score", "Learning"].map((x, i) => (
                      <span key={x} className={`rounded-lg px-3 py-2 text-[13px] font-medium ${i === 0 ? "bg-navy-hover text-white" : "text-on-navy"}`}>{x}</span>
                    ))}
                  </div>
                  <div className="flex min-w-0 flex-col gap-4 bg-soft p-4 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-col gap-0.5">
                        <span className={`${display} text-[20px] font-bold`}>Good morning, Riya</span>
                        <span className="text-[13px] text-mute">Chapter Pinnacle · next meeting Thursday, 7:30 AM</span>
                      </div>
                      <span className="chip chip-success">RSVP yes</span>
                    </div>
                    <div className="grid gap-4 lg:grid-cols-[240px_minmax(0,1fr)]">
                      <div className="card flex items-center gap-4 p-4 lg:flex-col lg:items-start">
                        <ScoreRing score={me.score} size={104} />
                        <div className="flex flex-col gap-1.5">
                          <span className="text-[13px] text-mute">KOIN Score</span>
                          <span><TierChip score={me.score} /></span>
                          <span className="text-[13px] text-ink-2">{85 - me.score} points to Platinum</span>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        {[
                          { label: "Referrals given", node: <CountUp value={me.given} />, note: "Last 6 months" },
                          { label: "Referrals received", node: <CountUp value={me.received} />, note: "2 waiting on you" },
                          { label: "Business thanked", node: <CountUp value={me.businessGiven / 100000} prefix="₹" suffix="L" />, note: "Closed business" },
                          { label: "One-to-ones", node: <CountUp value={me.oneToOnes} />, note: "0.9 a week" },
                        ].map((t) => (
                          <div key={t.label} className="card flex flex-col gap-1.5 p-4">
                            <span className="text-[13px] text-mute">{t.label}</span>
                            <span className={`${display} text-[26px] leading-none font-bold`}>{t.node}</span>
                            <span className="text-xs text-mute">{t.note}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="card flex flex-col">
                      <div className="flex items-center justify-between gap-3 px-4 pt-4 pb-2">
                        <span className={`${display} text-[16px] font-bold`}>Referrals you received</span>
                        <span className="text-xs text-mute">Sample</span>
                      </div>
                      <ul className="flex flex-col">
                        {myReferrals.map((r) => (
                          <li key={r.id} className="flex items-center gap-3 border-t border-hairline px-4 py-3">
                            <Avatar name={r.from} size={34} />
                            <span className="flex min-w-0 flex-1 flex-col">
                              <span className="truncate text-sm font-semibold">{r.contact}</span>
                              <span className="truncate text-xs text-mute">From {r.from} · {r.when}</span>
                            </span>
                            <Status>{r.status}</Status>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              <figcaption className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-sm text-on-navy">
                <span>The member portal, shown with sample data</span>
                <Link href="/login" className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-white hover:underline">See it live <ArrowRight size={16} aria-hidden="true" /></Link>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* 8. KOIN Score */}
      <section id="score" className="scroll-mt-20">
        <div className="wrap grid items-start gap-x-14 gap-y-12 py-16 sm:py-24 lg:grid-cols-2">
          <div className="flex flex-col gap-8">
            <SectionHead eyebrow="KOIN Score" title="One number that shows how much a member gives.">
              <p>Every member has a KOIN Score out of 100, worked out over the last six months. It rewards giving, not receiving, and it is visible only to the member and their chapter.</p>
            </SectionHead>
            <ul className="grid gap-3 sm:grid-cols-2">
              {tiers.map((t, i) => (
                <li key={t.range}>
                  <Reveal delay={i * 80} className="h-full">
                    <div className="card card-hover flex h-full flex-col gap-2.5 p-5">
                      <div className="flex items-center justify-between gap-3">
                        <TierChip score={t.score} />
                        <span className={`${display} text-[15px] font-bold tabular-nums`}>{t.range}</span>
                      </div>
                      <p className="text-sm leading-relaxed text-ink-2">{t.text}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
          <Reveal from="right" className="card flex flex-col gap-5 p-6 sm:p-8">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-[20px] font-bold">What earns points</h3>
              <span className="text-[13px] text-mute">100 points in all</span>
            </div>
            <ul className="flex flex-col gap-4">
              {weights.map((w) => (
                <li key={w.label} className="flex flex-col gap-1.5">
                  <div className="flex items-baseline justify-between gap-3 text-sm">
                    <span className="font-semibold">{w.label}</span>
                    <span className="text-right text-mute">{w.full}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-neutral-bg">
                      <div className="h-full rounded-full bg-navy" style={{ width: `${(w.points / 25) * 100}%` }} />
                    </div>
                    <span className={`${display} w-12 text-right text-[15px] font-bold tabular-nums`}>{w.points} pts</span>
                  </div>
                </li>
              ))}
            </ul>
            <p className="rounded-lg bg-info-bg px-3.5 py-2.5 text-[13px] text-navy">
              Your score page always shows the single easiest action to reach the next tier.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 9. Find a chapter */}
      <section id="chapters" className="scroll-mt-20 bg-soft">
        <div className="wrap flex flex-col gap-6 py-16 sm:py-24">
          <ChapterFinder
            initialProfession="Interior designer"
            heading={
              <div className="flex max-w-[600px] flex-col gap-3.5">
                <span className="eyebrow">Find a chapter</span>
                <h2 className={h2Class}>See which seats are still open near you.</h2>
                <p className="text-[17px] leading-relaxed text-ink-2">Choose your profession. Each chapter tells you at once whether the seat is open or taken.</p>
              </div>
            }
          />
          <p className="text-[13px] text-mute">Chapters, venues and member counts shown here are sample data for this demo.</p>
        </div>
      </section>

      {/* 10. Culture and business */}
      <section id="culture" className="scroll-mt-20 overflow-x-clip">
        <div className="wrap grid items-center gap-x-14 gap-y-12 py-16 sm:py-24 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <Reveal from="left" className="flex flex-col gap-2.5">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <Photo src="/images/awards-night.jpg" alt="A dark ballroom with chandeliers, stage lights and guests seated at round tables" sizes="(min-width: 1024px) 600px, 100vw" className="col-span-2 aspect-[16/9] rounded-3xl" />
              <Photo src="/images/festival.jpg" alt="Lit clay diyas on a tray with marigold petals" sizes="(min-width: 1024px) 300px, 50vw" className="aspect-square rounded-[20px]" />
              <div className="grid grid-rows-2 gap-3 sm:gap-4">
                <Photo src="/images/workshop.jpg" alt="A man standing in a metal fabrication workshop" sizes="(min-width: 1024px) 300px, 50vw" className="min-h-[88px] rounded-[20px]" />
                <Photo src="/images/networking.jpg" alt="A crowd of professionals mingling with drinks in warm light" sizes="(min-width: 1024px) 300px, 50vw" className="min-h-[88px] rounded-[20px]" />
              </div>
            </div>
            <span className="text-xs text-mute">Stock photos for illustration.</span>
          </Reveal>
          <div className="flex min-w-0 flex-col gap-7">
            <SectionHead eyebrow="Culture and business, together" title="The council is more than a Thursday meeting.">
              <p>
                Members&apos; families know each other. Festivals, awards nights, factory visits and learning sessions sit in the same calendar as the weekly meetings, because people send work to people they know well.
              </p>
            </SectionHead>
            <ul className="flex flex-col gap-3">
              {events.slice(0, 4).map((e, i) => (
                <li key={e.slug}>
                  <Reveal delay={i * 70}>
                    <div className="card card-hover flex flex-wrap items-center gap-x-4 gap-y-3 p-4">
                      <div className="flex h-[58px] w-[54px] shrink-0 flex-col items-center justify-center rounded-[10px] bg-navy text-white">
                        <span className="text-[11px] tracking-[1px]">{e.month}</span>
                        <span className={`${display} text-lg font-bold`}>{e.dayNum}</span>
                      </div>
                      <div className="flex min-w-0 flex-[1_1_180px] flex-col gap-0.5">
                        <span className="text-[15px] font-semibold">{e.title}</span>
                        <span className="text-[13px] text-mute">{e.who}</span>
                      </div>
                      <Status>{e.type}</Status>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
            <ArrowLink href="/events">See the full calendar</ArrowLink>
          </div>
        </div>
      </section>

      {/* 11. Who it is for */}
      <section id="who" className="scroll-mt-20 bg-soft">
        <div className="wrap flex flex-col gap-12 py-16 sm:py-24">
          <SectionHead eyebrow="Who KOIN is for" title="Owners who would rather be recommended than advertised.">
            <p>KOIN is open to every business owner, from every community. What members share is that they run the business themselves and can decide in the room.</p>
          </SectionHead>
          <ul className="grid gap-5 md:grid-cols-3">
            {audiences.map((a, i) => (
              <li key={a.title}>
                <Reveal delay={i * 100} className="h-full">
                  <article className="card card-hover flex h-full flex-col overflow-hidden">
                    <Photo src={a.image} alt={a.alt} sizes="(min-width: 768px) 380px, 100vw" className="aspect-[3/2]" />
                    <div className="flex flex-col gap-3 p-6">
                      <span className="flex size-11 items-center justify-center rounded-xl bg-info-bg text-navy"><a.icon size={22} aria-hidden="true" /></span>
                      <h3 className="text-[20px] font-bold">{a.title}</h3>
                      <p className="text-[15px] leading-relaxed text-ink-2">{a.text}</p>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
          <p className="text-xs text-mute">Stock photos for illustration. They do not show KOIN members.</p>
        </div>
      </section>

      {/* 12. Member story (placeholder until a real testimonial is supplied) */}
      <section id="stories" className="scroll-mt-20">
        <div className="wrap grid items-center gap-x-14 gap-y-10 py-16 sm:py-24 md:grid-cols-[260px_minmax(0,1fr)]">
          <Reveal from="scale">
            <div className="flex aspect-[4/5] w-full max-w-[260px] items-center justify-center rounded-3xl border border-dashed border-hairline-input bg-soft text-sm text-mute">
              [Member photo]
            </div>
          </Reveal>
          <Reveal delay={100}>
            <figure className="flex min-w-0 flex-col gap-6">
              <span className="eyebrow">Member story</span>
              <blockquote className={`${display} text-[24px] leading-[1.35] font-semibold tracking-[-0.5px] text-balance text-navy sm:text-[30px]`}>
                [A real member&apos;s words go here: what they do, the referral that changed their year, and what it was worth.]
              </blockquote>
              <figcaption className="text-[15px] text-ink-2">
                <strong>[Member name]</strong> · [Business], [Chapter]
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* 13. Questions */}
      <section id="faq" className="scroll-mt-20 bg-soft">
        <div className="wrap grid items-start gap-x-14 gap-y-10 py-16 sm:py-24 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div className="flex flex-col gap-6 lg:sticky lg:top-28">
            <SectionHead eyebrow="Questions" title="What owners ask before their first visit.">
              <p>If your question is not here, ask it at the meeting. The guest host will sit with you afterwards.</p>
            </SectionHead>
            <Link href="/visit" className="btn btn-lg btn-primary self-start">Book a guest visit</Link>
          </div>
          <Reveal>
            <Faq />
          </Reveal>
        </div>
      </section>

      {/* 14. Final call to action */}
      <CtaBand />
    </>
  );
}
