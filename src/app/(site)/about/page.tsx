import { Check, Clock, Eye, HeartHandshake, Scale, Sprout } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/motion";
import { CtaBand } from "@/components/site-chrome";
import { TierChip } from "@/components/ui";
import { PageHero, Photo, SectionHead } from "../parts";

export const metadata: Metadata = { title: "About" };

const pillars = [
  {
    name: "Culture",
    image: "/images/festival.jpg", alt: "Lit clay diyas on a tray with marigold petals",
    text: "Members and their families know each other. Festivals, awards nights and family evenings sit in the same calendar as the weekly meetings, because people send work to people they know well.",
    points: ["Family evenings and festivals", "Annual awards night", "Open to every business owner, from every community"],
  },
  {
    name: "Business",
    image: "/images/handshake.jpg", alt: "Two men shaking hands, one of them smiling",
    text: "Each chapter is a room of owners from different professions who pass each other referrals every week, record what closes, and can see exactly what the chapter is worth.",
    points: ["Weekly structured meeting", "Referrals and one-to-ones", "Closed business recorded in rupees"],
  },
];

const values = [
  { icon: HeartHandshake, title: "Give first", text: "Members are measured by what they give: referrals, time and introductions. Receiving follows." },
  { icon: Clock, title: "Show up", text: "The meeting starts on time, every week. Being present is the first promise a member makes." },
  { icon: Scale, title: "Stake your name", text: "A referral carries the giver's reputation. Members only recommend work they would buy themselves." },
  { icon: Eye, title: "Keep it visible", text: "Referrals, closed business and attendance are recorded, so nobody has to guess who is contributing." },
  { icon: Sprout, title: "Grow together", text: "Learning is part of every meeting, and learning hours count towards every member's KOIN Score." },
];

const rules = [
  { title: "One seat per profession", text: "A chapter admits one member for each profession. When your seat is taken, nobody in the room competes with you." },
  { title: "A weekly 90-minute meeting", text: "Same day, same time, same venue. Members are expected to attend, or to send a substitute when they cannot." },
  { title: "Three absences in six months", text: "A late arrival or early exit counts as half an absence. A substitute counts as present." },
  { title: "Give referrals", text: "A referral is a real introduction to someone who needs the work and expects the call. Members give before they expect to receive." },
  { title: "Record closed business", text: "When a referral turns into paid work, the receiver records its value and says thanks to the member who gave it." },
  { title: "Guests may visit twice", text: "Anyone can attend two meetings as a guest. After that, they apply for a seat or step back." },
];

const structure = [
  { level: "KOIN Council", text: "The head office. Sets the category list, fees, KOIN Score rules and the council calendar." },
  { level: "Region or city", text: "A regional director looks after chapter health, launches new chapters and approves leadership teams." },
  { level: "Chapter", text: "20 to 60 seats, one per profession, with a leadership team chosen from its own members for a fixed term." },
];

const roles = [
  { role: "President", text: "Runs the weekly meeting and speaks for the chapter." },
  { role: "Vice President", text: "Owns the chapter register, attendance and KOIN Scores." },
  { role: "Secretary / Treasurer", text: "Collects dues and meeting fees, issues invoices, books the venue." },
  { role: "Membership committee", text: "Reviews applications, checks seat conflicts and renewals." },
  { role: "Guest host", text: "Welcomes guests at the door and follows up after their visit." },
  { role: "Learning coordinator", text: "Plans the weekly learning slot and shares the material." },
];

const tiers = [
  { score: 90, range: "85 and above", text: "Members the chapter leans on." },
  { score: 75, range: "70 to 84", text: "Consistently active every week." },
  { score: 60, range: "50 to 69", text: "Taking part, with room to give more." },
  { score: 40, range: "Below 50", text: "Getting started, or needs a push." },
];

const join = [
  { title: "Visit", text: "Come to a meeting as a guest. The first visit is free and you may come twice." },
  { title: "Apply", text: "Fill in a short form about your business and name two references." },
  { title: "Committee", text: "The chapter's membership committee checks your seat, calls your references and speaks to you." },
  { title: "Induction", text: "You are welcomed at a weekly meeting and your profession's seat is yours." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About KOIN" title="A council where business owners grow by trusting each other first."
        image="/images/hero-meeting.jpg" alt="A team of six around a table applauding a woman standing at the head of the room"
      >
        <p>
          KOIN, the Culture &amp; Business Council, is a network of chapters. Each chapter is a group of business owners, one per profession, who meet every week and send each other work they would stake their name on.
        </p>
      </PageHero>

      <section className="overflow-x-clip">
        <div className="wrap grid items-center gap-x-14 gap-y-10 py-16 sm:py-24 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <SectionHead eyebrow="Our story" title="Started by owners, for owners." />
            <Reveal className="flex flex-col gap-4 text-[17px] leading-relaxed text-ink-2">
              <p>
                KOIN was founded in [FOUNDING YEAR] in [CITY] by [FOUNDER NAME], with a first chapter of [NUMBER] business owners. [One or two sentences in the founder&apos;s own words about why the council was started.]
              </p>
              <p>
                The idea is simple and old: in every market, work has always moved between people who trust each other. KOIN gives that habit a weekly meeting, a set of rules and a record, so trust turns into business that can be counted.
              </p>
              <p>
                The council is open to every business owner. What it asks for is commitment: one morning a week, and the willingness to give before you receive.
              </p>
            </Reveal>
            <Reveal>
              <dl className="grid grid-cols-3 gap-4 border-t border-hairline pt-6">
                {[["[FOUNDING YEAR]", "Founded"], ["[CITY]", "First chapter"], ["[NUMBER]", "Chapters today"]].map(([v, k]) => (
                  <div key={k} className="flex min-w-0 flex-col gap-1">
                    <dt className="order-2 text-[13px] text-mute">{k}</dt>
                    <dd className="font-[family-name:var(--font-display)] text-[15px] font-bold break-words text-navy sm:text-[18px]">{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
          <Reveal from="right">
            <figure className="flex flex-col gap-2.5">
              <div className="grid grid-cols-5 gap-3 sm:gap-4">
                <Photo src="/images/skyline.jpg" alt="The Mumbai skyline across the bay under a pink sky" sizes="(min-width: 1024px) 330px, 60vw" className="col-span-3 aspect-[4/5] rounded-3xl" />
                <div className="col-span-2 grid grid-rows-2 gap-3 sm:gap-4">
                  <Photo src="/images/owner-shop.jpg" alt="A grey-bearded shopkeeper smiling inside his shoe shop" sizes="(min-width: 1024px) 220px, 40vw" className="rounded-[20px]" />
                  <Photo src="/images/textile-floor.jpg" alt="A woman reviewing swatch books on a textile factory floor" sizes="(min-width: 1024px) 220px, 40vw" className="rounded-[20px]" />
                </div>
              </div>
              <figcaption className="text-xs text-mute">Stock photos for illustration. They do not show KOIN members or the council&apos;s city.</figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <section className="bg-soft">
        <div className="wrap flex flex-col gap-10 py-16 sm:py-24">
          <SectionHead eyebrow="Two pillars" title="Culture builds the trust. Business puts it to work." />
          <div className="grid gap-5 md:grid-cols-2">
            {pillars.map((p, i) => (
              <Reveal key={p.name} delay={i * 120} className="h-full">
                <article className="card card-hover flex h-full flex-col overflow-hidden">
                  <Photo src={p.image} alt={p.alt} sizes="(min-width: 768px) 580px, 100vw" className="aspect-[16/9]" />
                  <div className="flex flex-col gap-4 p-6 sm:p-7">
                    <h3 className="text-[24px] font-bold text-navy">{p.name}</h3>
                    <p className="text-[16px] leading-relaxed text-ink-2">{p.text}</p>
                    <ul className="flex flex-col gap-2">
                      {p.points.map((x) => (
                        <li key={x} className="flex items-start gap-2.5 text-[15px]">
                          <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-success-bg text-success"><Check size={13} strokeWidth={3} aria-hidden="true" /></span>
                          {x}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="text-xs text-mute">Stock photos for illustration.</p>
        </div>
      </section>

      <section>
        <div className="wrap flex flex-col gap-10 py-16 sm:py-24">
          <SectionHead eyebrow="What members value" title="Five things we expect of each other." />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {values.map((v, i) => (
              <li key={v.title}>
                <Reveal delay={i * 70} className="h-full">
                  <div className="card card-hover flex h-full flex-col gap-3 p-5">
                    <span className="flex size-11 items-center justify-center rounded-xl bg-info-bg text-navy"><v.icon size={22} aria-hidden="true" /></span>
                    <h3 className="text-[18px] font-bold">{v.title}</h3>
                    <p className="text-[15px] leading-relaxed text-ink-2">{v.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-soft">
        <div className="wrap flex flex-col gap-10 py-16 sm:py-24">
          <SectionHead eyebrow="The rules, in plain words" title="Six rules every chapter keeps." />
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {rules.map((r, i) => (
              <li key={r.title}>
                <Reveal delay={(i % 3) * 80} className="h-full">
                  <div className="card card-hover flex h-full flex-col gap-3 p-6">
                    <span className="font-[family-name:var(--font-display)] text-[15px] font-extrabold text-mute">0{i + 1}</span>
                    <h3 className="text-[19px] font-bold">{r.title}</h3>
                    <p className="text-[15px] leading-relaxed text-ink-2">{r.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section>
        <div className="wrap grid items-start gap-x-14 gap-y-12 py-16 sm:py-24 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div className="flex flex-col gap-8">
            <SectionHead eyebrow="How the council is run" title="Led by members, one term at a time.">
              <p>Every chapter is run by its own members. Leadership roles are held for a term of six or twelve months and then pass on, so the chapter never depends on one person.</p>
            </SectionHead>
            <ol className="flex flex-col">
              {structure.map((s, i) => (
                <li key={s.level} className="grid grid-cols-[20px_minmax(0,1fr)] gap-x-4">
                  <span className="flex flex-col items-center" aria-hidden="true">
                    <span className="mt-1.5 size-3 shrink-0 rounded-full bg-navy" />
                    {i < structure.length - 1 && <span className="w-px flex-1 bg-hairline-input" />}
                  </span>
                  <Reveal delay={i * 90} className="flex flex-col gap-1 pb-6">
                    <h3 className="text-[18px] font-bold">{s.level}</h3>
                    <p className="text-[15px] leading-relaxed text-ink-2">{s.text}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
            <Reveal>
              <dl className="grid gap-4 rounded-[14px] bg-soft p-6 sm:grid-cols-2">
                <div className="flex flex-col gap-1"><dt className="order-2 text-[13px] text-mute">Council chairperson</dt><dd className="font-semibold">[CHAIRPERSON NAME]</dd></div>
                <div className="flex flex-col gap-1"><dt className="order-2 text-[13px] text-mute">Council office</dt><dd className="font-semibold">[ADDRESS]</dd></div>
              </dl>
            </Reveal>
          </div>
          <Reveal from="right" className="card flex flex-col p-2 sm:p-3">
            <h3 className="px-4 pt-4 pb-2 text-[20px] font-bold">The chapter leadership team</h3>
            <ul className="flex flex-col">
              {roles.map((r) => (
                <li key={r.role} className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-t border-hairline px-4 py-3.5 first:border-t-0">
                  <span className="w-[190px] text-[15px] font-semibold text-navy">{r.role}</span>
                  <span className="min-w-0 flex-[1_1_220px] text-[15px] leading-relaxed text-ink-2">{r.text}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="bg-soft">
        <div className="wrap grid items-start gap-x-14 gap-y-10 py-16 sm:py-24 lg:grid-cols-2">
          <SectionHead eyebrow="KOIN Score" title="One number that shows how much a member gives.">
            <p>
              Every member has a KOIN Score out of 100, worked out over the last six months. It rewards attendance, referrals given, one-to-ones, guests invited, learning hours, closed business thanked and sponsoring a new member. The score is private to the member and their chapter.
            </p>
            <p className="pt-3"><Link href="/#score" className="link">See what earns points</Link></p>
          </SectionHead>
          <ul className="flex min-w-0 flex-col gap-3">
            {tiers.map((t, i) => (
              <li key={t.range}>
                <Reveal delay={i * 70}>
                  <div className="card card-hover flex flex-wrap items-center gap-x-4 gap-y-2 p-5">
                    <span className="w-[84px]"><TierChip score={t.score} /></span>
                    <span className="w-[110px] text-sm font-semibold tabular-nums">{t.range}</span>
                    <span className="min-w-0 flex-[1_1_160px] text-sm text-mute">{t.text}</span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section>
        <div className="wrap flex flex-col gap-10 py-16 sm:py-24">
          <SectionHead eyebrow="How to join" title="Four steps from guest to member." />
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {join.map((j, i) => (
              <li key={j.title}>
                <Reveal delay={i * 90} className="h-full">
                  <div className="card card-hover flex h-full flex-col gap-3 p-6">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-info-bg text-sm font-semibold text-navy">{i + 1}</span>
                    <h3 className="text-[19px] font-bold">{j.title}</h3>
                    <p className="text-[15px] leading-relaxed text-ink-2">{j.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
          <div className="flex flex-wrap gap-3">
            <Link href="/visit" className="btn btn-lg btn-primary">Visit a chapter as a guest</Link>
            <Link href="/apply" className="btn btn-lg btn-outline">Apply for a seat</Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
