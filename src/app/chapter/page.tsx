import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLink, Card, MiniBars, PageHeader, PersonRow, StatGrid, StatTile, TierChip } from "@/components/ui";
import { agenda, applications, guests, inr, inrShort, meetings, myChapter, weeklyTrend } from "@/lib/data";
import { chapterMembers, duesRows, finance, healthOf } from "./_data";

export const metadata: Metadata = { title: "Overview" };

export default function ChapterOverview() {
  const waiting = applications.filter((a) => ["Applied", "Conflict check", "Interview"].includes(a.stage));
  const conflicts = applications.filter((a) => a.conflict !== "None").length;
  const atRisk = chapterMembers.filter((x) => healthOf(x) === "At risk");
  const unpaid = duesRows.filter((d) => d.status !== "Paid");
  const overdue = unpaid.filter((d) => d.status === "Overdue").length;
  const followUp = guests.filter((g) => g.status === "Follow up" || g.status === "Registered");
  const week = weeklyTrend[weeklyTrend.length - 1];
  const prev = weeklyTrend[weeklyTrend.length - 2];
  const next = meetings[0];
  const givers = [...chapterMembers].sort((a, b) => b.given - a.given).slice(0, 5);

  const attention = [
    { count: waiting.length, label: "Applications waiting on the Membership committee", detail: `${conflicts} with a seat conflict to decide`, href: "/chapter/applications", cta: "Review applications", chip: conflicts ? "chip-danger" : "chip-warning", state: conflicts ? "Conflict" : "Waiting" },
    { count: atRisk.length, label: "Members at risk", detail: atRisk.map((x) => `${x.name} (${x.absences} absences)`).join(", "), href: "/chapter/members", cta: "Open member health", chip: "chip-danger", state: "At risk" },
    { count: unpaid.length, label: "Members with unpaid dues", detail: `${inr(finance.outstanding)} outstanding, ${overdue} overdue`, href: "/chapter/finance", cta: "Open finance", chip: overdue ? "chip-danger" : "chip-warning", state: overdue ? "Overdue" : "Due" },
    { count: followUp.length, label: "Guests to follow up", detail: followUp.map((g) => g.name).join(", "), href: "/chapter/guests", cta: "Open guest pipeline", chip: "chip-warning", state: "Follow up" },
  ];

  return (
    <>
      <PageHeader title="Chapter Pinnacle" sub={`${myChapter.day}s, ${myChapter.time} · ${myChapter.venue} · President ${myChapter.president}`}>
        <Link href="/chapter/meeting" className="btn btn-primary">Open meeting runner</Link>
      </PageHeader>

      <Card title="Needs your attention" pad={false}>
        <ul className="flex flex-col">
          {attention.map((a) => (
            <li key={a.label} className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-hairline px-5 py-3.5">
              <span className="w-9 font-[family-name:var(--font-display)] text-[26px] leading-none font-bold tabular-nums">{a.count}</span>
              <div className="flex min-w-[200px] flex-1 flex-col gap-0.5">
                <span className="text-sm font-semibold">{a.label}</span>
                <span className="text-[13px] text-mute">{a.detail}</span>
              </div>
              <span className={`chip ${a.chip}`}>{a.state}</span>
              <Link href={a.href} className="link flex min-h-11 items-center text-sm">{a.cta} →</Link>
            </li>
          ))}
        </ul>
      </Card>

      <StatGrid>
        <StatTile label="Members / seats" value={`${myChapter.members} / ${myChapter.seats}`} note={`${myChapter.seats - myChapter.members} seats open`} />
        <StatTile label="Referrals this week" value={String(week.referrals)} note={`${week.referrals >= prev.referrals ? "Up" : "Down"} ${Math.abs(week.referrals - prev.referrals)} on last week`} tone={week.referrals >= prev.referrals ? "success" : "warning"} />
        <StatTile label="Closed business this week" value={inrShort(Math.round(week.business * 100000))} note={`${inrShort(Math.round(prev.business * 100000))} last week`} />
        <StatTile label="Attendance" value={`${myChapter.attendance}%`} note="Target 95%" tone={myChapter.attendance >= 95 ? "success" : "warning"} />
      </StatGrid>

      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <Card title="Referrals passed, last 6 weeks" action={<ArrowLink href="/chapter/reports">Reports</ArrowLink>}>
          <MiniBars data={weeklyTrend.map((w) => ({ label: w.week, value: w.referrals }))} />
        </Card>

        <Card title="Next meeting" action={<span className="chip chip-neutral">{next.status}</span>}>
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <span className="font-[family-name:var(--font-display)] text-[24px] leading-tight font-bold">{next.day}, {next.date}</span>
              <span className="text-sm text-mute">{myChapter.time} · {myChapter.venue}</span>
            </div>
            <dl className="flex flex-col gap-2 text-sm">
              <div className="flex justify-between gap-3"><dt className="text-mute">Feature presentation</dt><dd className="text-right font-medium">{next.feature}</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-mute">Guests registered</dt><dd className="font-medium tabular-nums">{guests.filter((g) => g.meeting === next.date).length}</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-mute">Agenda</dt><dd className="font-medium tabular-nums">{agenda.length} items, {agenda.reduce((s, a) => s + a.mins, 0)} min</dd></div>
            </dl>
            <Link href="/chapter/meeting" className="btn btn-secondary self-start">Run this meeting</Link>
          </div>
        </Card>
      </div>

      <Card title="Top givers, last 6 months" action={<ArrowLink href="/chapter/members">All members</ArrowLink>}>
        <ol className="flex flex-col gap-4">
          {givers.map((g) => (
            <li key={g.slug}>
              <PersonRow
                name={g.name}
                sub={`${g.category} · ${inrShort(g.businessGiven)} closed business thanked`}
                right={
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold tabular-nums">{g.given} referrals</span>
                    <span className="hidden sm:inline-flex"><TierChip score={g.score} /></span>
                  </div>
                }
              />
            </li>
          ))}
        </ol>
      </Card>
    </>
  );
}
