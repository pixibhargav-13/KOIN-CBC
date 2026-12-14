import Image from "next/image";
import type { ReactNode } from "react";
import { Reveal } from "@/components/motion";
import { agenda } from "@/lib/data";

/** Section heading size used across the public pages. */
export const h2Class = "text-[30px] leading-[1.12] font-bold tracking-[-1px] text-navy sm:text-[40px]";

/** Eyebrow + heading + optional lead paragraph that opens a section. */
export function SectionHead({ eyebrow, title, children, center = false }: { eyebrow: string; title: string; children?: ReactNode; center?: boolean }) {
  return (
    <Reveal className={`flex max-w-[680px] flex-col gap-3.5 ${center ? "mx-auto items-center text-center" : ""}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className={h2Class}>{title}</h2>
      {children && <div className="text-[17px] leading-relaxed text-ink-2">{children}</div>}
    </Reveal>
  );
}

/** Rounded photograph that fills its box. Give the box its shape with `className` (aspect ratio or height). */
export function Photo({ src, alt, sizes, className = "", zoom = false, preload = false, imgClassName = "" }: {
  src: string; alt: string; sizes: string; className?: string; zoom?: boolean; preload?: boolean; imgClassName?: string;
}) {
  return (
    <div className={`relative overflow-hidden bg-neutral-bg ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} preload={preload} className={`object-cover ${zoom ? "kenburns" : ""} ${imgClassName}`} />
    </div>
  );
}

/** Image-led band that opens every public page except home: copy on the left, photograph on the right. */
export function PageHero({ eyebrow, title, image, alt, children, actions }: {
  eyebrow: string; title: string; image: string; alt: string; children?: ReactNode; actions?: ReactNode;
}) {
  return (
    <section className="overflow-x-clip bg-soft">
      <div className="wrap grid items-center gap-x-14 gap-y-10 py-12 sm:py-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:py-20">
        <div className="page-in flex min-w-0 flex-col gap-4">
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="max-w-[780px] text-[36px] leading-[1.08] font-bold tracking-[-1.2px] text-navy sm:text-[48px]">{title}</h1>
          {children && <div className="max-w-[640px] text-[17px] leading-relaxed text-ink-2">{children}</div>}
          {actions && <div className="flex flex-wrap gap-3 pt-2">{actions}</div>}
        </div>
        <Reveal from="scale">
          <Photo src={image} alt={alt} zoom preload sizes="(min-width: 1024px) 560px, 100vw" className="aspect-[16/10] rounded-3xl" />
        </Reveal>
      </div>
    </section>
  );
}

/** Flat <option> groups for a profession select, built from the category tree. */
export function ProfessionOptions({ tree }: { tree: { group: string; items: string[] }[] }) {
  return (
    <>
      {tree.map((g) => (
        <optgroup key={g.group} label={g.group}>
          {g.items.map((i) => (
            <option key={i} value={i}>{i}</option>
          ))}
        </optgroup>
      ))}
    </>
  );
}

const clock = (mins: number) => `${Math.floor(mins / 60)}:${String(mins % 60).padStart(2, "0")}`;

/** The 90-minute agenda with a start time for each item (every chapter starts at 7:30 AM). */
export const agendaTimes = agenda.reduce<{ item: string; mins: number; start: string }[]>((rows, a) => {
  const elapsed = rows.reduce((sum, r) => sum + r.mins, 0);
  return [...rows, { ...a, start: clock(7 * 60 + 30 + elapsed) }];
}, []);

const agendaNotes: Record<string, string> = {
  "Open networking": "Tea, business cards and introductions. Guests are met at the door by the guest host.",
  "Welcome and chapter updates": "The President opens on time and shares what the chapter did last week.",
  "Guest introductions": "Each guest says their name, business and profession.",
  "Member introductions, 45 seconds each": "Every member says what they do and exactly who they want to meet this week.",
  "Feature presentation": "One member gets ten minutes to show their work in depth. The slot rotates weekly.",
  "Referrals and thank-yous": "Members pass referrals across the room and say thanks for closed business, in rupees.",
  "Learning slot": "A five-minute lesson on giving better referrals. It counts towards learning hours.",
  "Chapter register and close": "Attendance is confirmed in the chapter register and the meeting ends at 9:00 sharp.",
};

/** Vertical minute-by-minute timeline of the weekly meeting. */
export function AgendaTimeline({ compact = false }: { compact?: boolean }) {
  const total = agenda.reduce((s, a) => s + a.mins, 0);
  return (
    <div className="flex flex-col gap-6">
      <div className="flex h-3 gap-1 overflow-hidden rounded-full" role="img" aria-label={`The ${total}-minute meeting split into ${agenda.length} parts`}>
        {agenda.map((a, i) => (
          <span key={a.item} className={i % 2 === 0 ? "bg-navy" : "bg-[#8ea3c7]"} style={{ flexGrow: a.mins, flexBasis: 0 }} />
        ))}
      </div>
      <ol className="flex flex-col">
        {agendaTimes.map((a, i) => (
          <li key={a.item}>
            <Reveal delay={i * 50} className="grid grid-cols-[52px_20px_minmax(0,1fr)] gap-x-3">
              <span className="pt-0.5 font-[family-name:var(--font-display)] text-[15px] font-bold text-navy tabular-nums">{a.start}</span>
              <span className="flex flex-col items-center" aria-hidden="true">
                <span className="mt-1.5 size-3 shrink-0 rounded-full border-2 border-navy bg-white" />
                {i < agendaTimes.length - 1 && <span className="w-px flex-1 bg-hairline-input" />}
              </span>
              <div className={`flex flex-col gap-1 ${compact ? "pb-5" : "pb-7"}`}>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <span className="text-[16px] font-semibold">{a.item}</span>
                  <span className="chip chip-neutral">{a.mins} min</span>
                </div>
                {!compact && <p className="text-[15px] leading-relaxed text-ink-2">{agendaNotes[a.item]}</p>}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}
