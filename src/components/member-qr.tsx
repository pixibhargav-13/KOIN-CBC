import QRCode from "qrcode";
import { chapterBySlug, members, type Member } from "@/lib/data";
import { Logo } from "./ui";

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://koin.example";

/** Membership number: KOIN-<chapter>-<running number>, e.g. KOIN-PIN-0001. */
export function memberIdOf(slug: string, chapterName = "") {
  const i = members.findIndex((m) => m.slug === slug);
  const m = members[i];
  const ch = (m ? chapterBySlug(m.chapter)?.name ?? "" : chapterName).replace(/^Chapter\s+/i, "").slice(0, 3).toUpperCase() || "NEW";
  // Accounts created in the demo are not in the sample list, so they get the next free number.
  const n = i >= 0 ? i + 1 : members.length + 26;
  return `KOIN-${ch}-${String(n).padStart(4, "0")}`;
}

/** What a member's QR code holds: the link to their public profile, which also identifies them at check-in. */
export const memberLink = (slug: string) => `${SITE}/members/${slug}`;
export const slugOf = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** A real, scannable QR code drawn as SVG. */
export function Qr({ value, size = 160, label, className = "" }: { value: string; size?: number; label: string; className?: string }) {
  const qr = QRCode.create(value, { errorCorrectionLevel: "M" });
  const n = qr.modules.size;
  let d = "";
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (qr.modules.data[y * n + x]) d += `M${x} ${y}h1v1h-1z`;
  return (
    <svg viewBox={`-2 -2 ${n + 4} ${n + 4}`} width={size} height={size} role="img" aria-label={label} className={`shrink-0 rounded-lg bg-white ${className}`} shapeRendering="crispEdges">
      <path d={d} fill="#071B3D" />
    </svg>
  );
}

export type CardPerson = { name: string; business: string; category: string; chapter: string; slug: string; id: string; since?: string };
export const cardPersonOf = (m: Member): CardPerson => ({
  name: m.name, business: m.business, category: m.category, chapter: chapterBySlug(m.chapter)?.name ?? "", slug: m.slug, id: memberIdOf(m.slug), since: m.joined,
});

/** The printed membership card, front and back, at bank-card proportions. */
export function MemberCardFront({ p, className = "" }: { p: CardPerson; className?: string }) {
  return (
    <div className={`relative flex aspect-[86/54] w-full flex-col justify-between overflow-hidden rounded-2xl bg-navy-deep p-5 text-white shadow-[0_18px_40px_rgba(7,27,61,0.28)] ${className}`}>
      <span className="pointer-events-none absolute -top-16 -right-16 size-48 rounded-full border border-gold-btn/25" aria-hidden="true" />
      <span className="pointer-events-none absolute -top-8 -right-8 size-32 rounded-full border border-gold-btn/20" aria-hidden="true" />
      <div className="flex items-start justify-between">
        <Logo onNavy size={20} />
        <span className="rounded-full bg-gold-btn px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-navy-deep uppercase">Member</span>
      </div>
      <div className="flex flex-col gap-0.5">
        <span className="text-[19px] leading-tight font-bold">{p.name}</span>
        <span className="text-[13px] text-on-navy">{p.business}</span>
        <span className="text-[12px] text-on-navy">{p.category} · {p.chapter}</span>
      </div>
      <div className="flex items-end justify-between text-[11px] text-on-navy">
        <span className="num font-semibold tracking-[0.12em] text-white">{p.id}</span>
        {p.since && <span>Member since {p.since}</span>}
      </div>
    </div>
  );
}

export function MemberCardBack({ p, className = "" }: { p: CardPerson; className?: string }) {
  return (
    <div className={`flex aspect-[86/54] w-full items-center gap-4 overflow-hidden rounded-2xl border border-hairline bg-white p-4 shadow-[0_18px_40px_rgba(7,27,61,0.12)] ${className}`}>
      <Qr value={memberLink(p.slug)} size={132} label={`QR code for ${p.name}`} className="h-full w-auto" />
      <div className="flex min-w-0 flex-col gap-1.5 text-[12px] leading-snug text-ink-2">
        <span className="text-[13px] font-bold text-navy">Scan this code</span>
        <span>At the door: marks you present.</span>
        <span>Anywhere else: opens your KOIN profile.</span>
        <span className="num mt-1 text-[11px] font-semibold tracking-[0.1em] text-mute">{p.id}</span>
      </div>
    </div>
  );
}
