import type { Metadata } from "next";
import { Card, PageHeader } from "@/components/ui";
import { guests, myChapter } from "@/lib/data";
import { guestFunnel } from "../_data";
import { GuestTable } from "./guest-table";

export const metadata: Metadata = { title: "Guest pipeline" };

export default function GuestsPage() {
  const top = guestFunnel[0].count;
  const inPipeline = (c: string) => guests.filter((g) => g.category === c && !["Joined", "Not interested"].includes(g.status)).length;
  const wanted = myChapter.openCategories
    .map((c) => ({ category: c, count: inPipeline(c), filled: guests.some((g) => g.category === c && g.status === "Joined") }))
    .sort((a, b) => Number(a.filled) - Number(b.filled) || a.count - b.count);

  return (
    <>
      <PageHeader title="Guest pipeline" sub="A Guest may attend 2 meetings before they must apply. Follow up within 24 hours of a visit." />

      <GuestTable />

      <Card title="Guest funnel, last 6 months">
        <ol className="grid gap-4 sm:grid-cols-5">
          {guestFunnel.map((f, i) => (
            <li key={f.stage} className="flex flex-col gap-2">
              <span className="text-[13px] text-mute">{f.stage}</span>
              <span className="font-[family-name:var(--font-display)] text-[28px] leading-none font-bold tabular-nums">{f.count}</span>
              <div className="h-2 overflow-hidden rounded-full bg-neutral-bg" aria-hidden="true">
                <div className="h-full rounded-full bg-navy" style={{ width: `${(f.count / top) * 100}%` }} />
              </div>
              <span className="text-xs text-mute">
                {i === 0 ? "Start of funnel" : `${Math.round((f.count / guestFunnel[i - 1].count) * 100)}% of ${guestFunnel[i - 1].stage.toLowerCase()}`}
              </span>
            </li>
          ))}
        </ol>
      </Card>

      <Card title="Open categories we most want Guests for">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {wanted.map((w) => (
            <li key={w.category} className="flex items-center justify-between gap-3 rounded-[10px] border border-hairline px-4 py-3">
              <span className="text-sm font-semibold">{w.category}</span>
              <span className={`chip ${w.filled ? "chip-success" : w.count ? "chip-info" : "chip-warning"}`}>
                {w.filled ? "Seat just filled" : w.count ? `${w.count} in pipeline` : "No Guest yet"}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-[13px] text-mute">Ask members to invite for the categories with no Guest yet at Thursday&apos;s meeting.</p>
      </Card>
    </>
  );
}
