import { ArrowLeft, Building2, CalendarDays, Phone } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Avatar, Logo, PersonRow } from "@/components/ui";
import { chapterBySlug, memberBySlug, members, testimonials } from "@/lib/data";
import { Reveal } from "@/components/motion";
import { CardActions } from "./card-actions";

export function generateStaticParams() {
  return members.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: PageProps<"/members/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const member = memberBySlug(slug);
  return { title: member ? `${member.name}, ${member.business}` : "Member" };
}

/** Drawn stand-in for a QR code: fixed corner squares plus a pattern seeded by the slug. */
function PlaceholderQr({ seed }: { seed: string }) {
  const n = 21;
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  const corner = (x: number, y: number) => (x < 8 && y < 8) || (x >= n - 8 && y < 8) || (x < 8 && y >= n - 8);
  const cells: { x: number; y: number }[] = [];
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      h = (Math.imul(h ^ (h >>> 13), 1274126177) + x * 31 + y * 17) | 0;
      if (!corner(x, y) && ((h >>> 9) & 1) === 1) cells.push({ x, y });
    }
  }
  const eyes = [[0, 0], [n - 7, 0], [0, n - 7]];
  return (
    <svg viewBox={`-1 -1 ${n + 2} ${n + 2}`} width="132" height="132" role="img" aria-label="Placeholder QR code" className="rounded-lg border border-hairline bg-white">
      {cells.map((c) => (
        <rect key={`${c.x}-${c.y}`} x={c.x} y={c.y} width="1" height="1" fill="#0f1e33" />
      ))}
      {eyes.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width="7" height="7" fill="#0b2a5b" />
          <rect x={x + 1} y={y + 1} width="5" height="5" fill="#ffffff" />
          <rect x={x + 2} y={y + 2} width="3" height="3" fill="#0b2a5b" />
        </g>
      ))}
    </svg>
  );
}

export default async function MemberProfilePage({ params }: PageProps<"/members/[slug]">) {
  const { slug } = await params;
  const member = memberBySlug(slug);
  if (!member) notFound();

  const chapter = chapterBySlug(member.chapter);
  const words = testimonials.filter((t) => t.to === member.name);
  const firstName = member.name.replace(/^Dr\.? /, "").split(" ")[0];

  return (
    <>
      <section className="bg-soft">
        <div className="wrap page-in flex flex-col gap-5 py-12 sm:py-16">
          <Link href="/members" className="link inline-flex min-h-11 items-center gap-1.5 self-start text-sm"><ArrowLeft size={16} aria-hidden="true" />Member directory</Link>
          <div className="flex flex-wrap items-center gap-5">
            <span className="rounded-full border-4 border-white shadow-[0_10px_28px_rgba(11,42,91,0.10)]"><Avatar name={member.name} size={92} /></span>
            <div className="flex min-w-0 flex-col gap-2">
              <h1 className="text-[32px] leading-[1.1] font-bold tracking-[-1px] text-navy sm:text-[44px]">{member.name}</h1>
              <p className="text-[17px] text-ink-2">{member.business}</p>
              <div className="flex flex-wrap gap-2">
                <span className="chip chip-info">{member.category}</span>
                {chapter && <span className="chip chip-neutral">{chapter.name}</span>}
                {member.role && <span className="chip chip-neutral">{member.role}</span>}
              </div>
            </div>
          </div>
          <ul className="flex flex-wrap gap-x-7 gap-y-2 text-sm text-ink-2">
            <li className="flex items-center gap-2"><Building2 size={16} className="text-mute" aria-hidden="true" />{member.city}</li>
            <li className="flex items-center gap-2"><CalendarDays size={16} className="text-mute" aria-hidden="true" />Member since {member.joined}</li>
            <li className="flex items-center gap-2"><Phone size={16} className="text-mute" aria-hidden="true" />{member.phone}</li>
          </ul>
        </div>
      </section>

      <section>
        <div className="wrap grid items-start gap-10 py-14 sm:py-20 lg:grid-cols-[minmax(0,1fr)_360px]">
          <Reveal className="flex min-w-0 flex-col gap-10">
            <div className="flex flex-col gap-3">
              <h2 className="text-[22px] font-bold text-navy">About</h2>
              <p className="text-[17px] leading-relaxed text-ink-2">{member.about}</p>
            </div>

            <div className="flex flex-col gap-3">
              <h2 className="text-[22px] font-bold text-navy">Services</h2>
              <ul className="flex flex-wrap gap-2.5">
                {member.services.map((s) => (
                  <li key={s} className="chip chip-neutral px-3.5 py-2 text-[13px]">{s}</li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <h2 className="text-[22px] font-bold text-navy">Ideal referral</h2>
              <p className="card p-5 text-[16px] leading-relaxed text-ink-2">{member.idealReferral}</p>
            </div>

            {chapter && (
              <div className="flex flex-col gap-3">
                <h2 className="text-[22px] font-bold text-navy">Chapter</h2>
                <div className="card flex flex-wrap items-center justify-between gap-4 p-5">
                  <div className="flex flex-col gap-1">
                    <span className="text-base font-semibold">{chapter.name}</span>
                    <span className="text-sm text-mute">{chapter.day}s, {chapter.time} · {chapter.venue}, {chapter.area}</span>
                    <span className="text-sm text-mute">Member since {member.joined}</span>
                  </div>
                  <Link href={`/chapters/${chapter.slug}`} className="btn btn-secondary">View chapter</Link>
                </div>
              </div>
            )}

            <div className="flex flex-col gap-3">
              <h2 className="text-[22px] font-bold text-navy">What members say</h2>
              {words.length > 0 && <p className="text-[13px] text-mute">Sample testimonials for this demo.</p>}
              {words.length === 0 ? (
                <p className="text-[15px] text-mute">No testimonials have been published for {firstName} yet.</p>
              ) : (
                <ul className="flex flex-col gap-4">
                  {words.map((t) => (
                    <li key={t.from} className="card card-hover flex flex-col gap-4 p-5 sm:p-6">
                      <blockquote className="text-[16px] leading-relaxed text-ink">{t.text}</blockquote>
                      <PersonRow name={t.from} sub={members.find((x) => x.name === t.from)?.business} />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Reveal>

          <aside className="flex flex-col gap-5 lg:sticky lg:top-28" aria-label="Digital business card">
            <div className="card flex flex-col gap-5 p-6 shadow-[0_18px_40px_rgba(11,42,91,0.08)]">
              <div className="flex items-center justify-between gap-3">
                <Logo size={20} />
                <span className="eyebrow">Digital business card</span>
              </div>
              <div className="flex items-center gap-4">
                <PlaceholderQr seed={member.slug} />
                <div className="flex min-w-0 flex-col gap-1">
                  <span className="text-[17px] font-bold">{member.name}</span>
                  <span className="text-sm text-ink-2">{member.business}</span>
                  <span className="text-sm text-mute">{member.category}</span>
                  <span className="pt-1 text-sm font-semibold tabular-nums">{member.phone}</span>
                </div>
              </div>
              <p className="text-xs text-mute">Sample QR. Scanning will open this profile once the site is live.</p>
              <CardActions name={member.name} />
            </div>

            <div className="card flex flex-col gap-3 bg-soft p-6">
              <h2 className="text-[19px] font-bold text-navy">Want to work with {firstName}?</h2>
              <p className="text-[15px] leading-relaxed text-ink-2">
                Meet {firstName} in person at the next {chapter?.name ?? "chapter"} meeting. Your first visit is free.
              </p>
              <Link href={chapter ? `/visit?chapter=${chapter.slug}` : "/visit"} className="btn btn-primary self-start">
                Book a guest visit
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
