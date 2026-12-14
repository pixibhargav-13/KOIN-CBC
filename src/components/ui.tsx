import Link from "next/link";
import type { ReactNode } from "react";
import { initials, tierOf, type Tier } from "@/lib/data";

/** KOIN wordmark. `onNavy` flips it for dark surfaces. */
export function Logo({ onNavy = false, size = 26 }: { onNavy?: boolean; size?: number }) {
  return (
    <span className="inline-flex items-baseline gap-1.5 font-[family-name:var(--font-wordmark)]">
      <span className={`font-black tracking-tight ${onNavy ? "text-white" : "text-navy"}`} style={{ fontSize: size }}>
        KOIN
      </span>
      <span className={`font-extrabold ${onNavy ? "text-on-navy" : "text-logo-grey"}`} style={{ fontSize: size * 0.52 }}>
        CBC
      </span>
    </span>
  );
}

export function Avatar({ name, size = 40, gold = false }: { name: string; size?: number; gold?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-semibold ${gold ? "bg-gold-soft text-gold-ink" : "bg-info-bg text-navy"}`}
      style={{ width: size, height: size, fontSize: size * 0.34 }}
    >
      {initials(name)}
    </span>
  );
}

const tierChip: Record<Tier, string> = {
  Platinum: "chip-info",
  Gold: "chip-gold",
  Silver: "chip-neutral",
  Bronze: "chip-warning",
};
export function TierChip({ score }: { score: number }) {
  const t = tierOf(score);
  return <span className={`chip ${tierChip[t]}`}>{t}</span>;
}

const statusTone: Record<string, string> = {
  New: "chip-warning", Contacted: "chip-info", "Meeting set": "chip-info", "Quote sent": "chip-info",
  Closed: "chip-success", Lost: "chip-neutral",
  Paid: "chip-success", Due: "chip-warning", Upcoming: "chip-neutral", Overdue: "chip-danger",
  Registered: "chip-info", Applied: "chip-gold", "Follow up": "chip-warning", Joined: "chip-success", "Not interested": "chip-neutral",
  Present: "chip-success", Absent: "chip-danger", Substitute: "chip-info", Late: "chip-warning", "RSVP yes": "chip-info",
  Held: "chip-neutral", Active: "chip-success", "At risk": "chip-danger", Watch: "chip-warning",
  Ask: "chip-info", Offer: "chip-gold", Culture: "chip-info", Business: "chip-gold", Learning: "chip-success",
};
/** Status pill. Unknown labels fall back to neutral. */
export function Status({ children, tone }: { children: string; tone?: string }) {
  return <span className={`chip ${tone ?? statusTone[children] ?? "chip-neutral"}`}>{children}</span>;
}

export function PageHeader({ title, sub, children }: { title: ReactNode; sub?: string; children?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex flex-col gap-1">
        <h1 className="text-[26px] font-bold tracking-[-0.5px]">{title}</h1>
        {sub && <p className="text-sm text-mute">{sub}</p>}
      </div>
      {children && <div className="flex flex-wrap gap-2.5">{children}</div>}
    </div>
  );
}

export function Card({ title, action, children, className = "", pad = true }: {
  title?: string; action?: ReactNode; children: ReactNode; className?: string; pad?: boolean;
}) {
  return (
    <section className={`card flex flex-col ${className}`}>
      {title && (
        <div className="flex items-center justify-between gap-3 px-5 pt-5 pb-3.5">
          <h2 className="text-[17px] font-bold">{title}</h2>
          {action}
        </div>
      )}
      <div className={pad ? (title ? "px-5 pb-5" : "p-5") : ""}>{children}</div>
    </section>
  );
}

export function StatTile({ label, value, note, tone = "mute" }: {
  label: string; value: string; note?: string; tone?: "mute" | "success" | "warning" | "danger";
}) {
  const c = { mute: "text-mute", success: "text-success", warning: "text-warning", danger: "text-danger" }[tone];
  return (
    <div className="card card-hover flex flex-col gap-2 p-5">
      <span className="text-[13px] text-mute">{label}</span>
      <span className="font-[family-name:var(--font-display)] text-[28px] leading-none font-bold tabular-nums">{value}</span>
      {note && <span className={`text-[13px] ${c}`}>{note}</span>}
    </div>
  );
}

export function StatGrid({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">{children}</div>;
}

/** Wrap wide tables so only the table scrolls sideways on phones. */
export function TableWrap({ children }: { children: ReactNode }) {
  return <div className="overflow-x-auto">{children}</div>;
}

export function ScoreRing({ score, size = 132 }: { score: number; size?: number }) {
  const stroke = size * 0.09;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`KOIN Score ${score} out of 100`}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#eef1f6" strokeWidth={stroke} />
      <circle
        cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#c99a2e" strokeWidth={stroke} strokeLinecap="round"
        strokeDasharray={`${(score / 100) * c} ${c}`} className="ring-draw" transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
      <text x="50%" y="50%" dy="0.1em" textAnchor="middle" dominantBaseline="middle" fontWeight="800" fontSize={size * 0.26} fill="#0f1e33" style={{ fontFamily: "var(--font-display)" }}>
        {score}
      </text>
    </svg>
  );
}

/** Horizontal progress bar with a label row; used for score parts and seat fill. */
export function Bar({ label, value, max, detail }: { label: string; value: number; max: number; detail?: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between gap-3 text-sm">
        <span className="font-medium">{label}</span>
        <span className="text-mute tabular-nums">{value} / {max}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-neutral-bg">
        <div className="h-full rounded-full bg-navy" style={{ width: `${Math.min(100, (value / max) * 100)}%` }} />
      </div>
      {detail && <span className="text-xs text-mute">{detail}</span>}
    </div>
  );
}

/** Simple vertical bar chart for weekly trends (no library). */
export function MiniBars({ data, unit = "" }: { data: { label: string; value: number }[]; unit?: string }) {
  const max = Math.max(...data.map((d) => d.value));
  return (
    <div className="flex h-40 items-end gap-3" role="img" aria-label={data.map((d) => `${d.label}: ${d.value}${unit}`).join(", ")}>
      {data.map((d, i) => (
        <div key={d.label} className="flex flex-1 flex-col items-center gap-1.5">
          <span className="text-xs font-medium tabular-nums">{d.value}{unit}</span>
          <div className={`w-full rounded-t-md ${i === data.length - 1 ? "bg-navy" : "bg-[#b9c7de]"}`} style={{ height: `${(d.value / max) * 100}px` }} />
          <span className="text-xs text-mute">{d.label}</span>
        </div>
      ))}
    </div>
  );
}

export function PersonRow({ name, sub, right, gold }: { name: string; sub?: string; right?: ReactNode; gold?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <Avatar name={name} gold={gold} />
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="text-sm font-semibold">{name}</span>
        {sub && <span className="text-[13px] text-mute">{sub}</span>}
      </div>
      {right}
    </div>
  );
}

export function DemoNote({ children }: { children: ReactNode }) {
  return <p className="rounded-lg bg-info-bg px-3.5 py-2.5 text-[13px] text-navy">{children}</p>;
}

export function ArrowLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="link text-sm">
      {children} →
    </Link>
  );
}
