import type { Metadata } from "next";
import { Bar, Card, DemoNote, MiniBars, PageHeader, PersonRow, StatGrid, StatTile, TableWrap, TierChip } from "@/components/ui";
import { chapterBySlug, chapters, councilStats, inrShort, members, tierOf, weeklyTrend, type Tier } from "@/lib/data";
import { chapterHealth, growth } from "../_data";

export const metadata: Metadata = { title: "Analytics" };

const tiers: { tier: Tier; band: string }[] = [
  { tier: "Platinum", band: "85 and above" },
  { tier: "Gold", band: "70 to 84" },
  { tier: "Silver", band: "50 to 69" },
  { tier: "Bronze", band: "Below 50" },
];

export default function AdminAnalytics() {
  const watch = chapters.filter((c) => chapterHealth(c).label !== "Healthy");
  const topGivers = [...members].sort((a, b) => b.given - a.given).slice(0, 5);
  const bronze = members.filter((m) => tierOf(m.score) === "Bronze").length;

  return (
    <>
      <PageHeader title="Council analytics" sub="Growth, referrals and closed business across all chapters." />

      <Card title="Worth a look">
        <ul className="flex flex-col gap-3 text-sm">
          {watch.map((c) => (
            <li key={c.slug} className="flex flex-wrap items-center gap-2.5">
              <span className="chip chip-warning">Watch</span>
              <span className="font-semibold">{c.name}</span>
              <span className="text-mute">{chapterHealth(c).why}</span>
            </li>
          ))}
          <li className="flex flex-wrap items-center gap-2.5">
            <span className="chip chip-warning">Watch</span>
            <span className="font-semibold">{bronze} members in Bronze</span>
            <span className="text-mute">Below 50 on the KOIN Score; their chapters have been told.</span>
          </li>
        </ul>
      </Card>

      <StatGrid>
        <StatTile label="Members" value={String(councilStats.members)} note={`+${growth.membersQuarter} this quarter`} tone="success" />
        <StatTile label="Chapters" value={String(councilStats.chapters)} note={`${councilStats.cities} city`} />
        <StatTile label="Business passed, 12 months" value={inrShort(councilStats.business12m)} note="Closed business thanked" tone="success" />
        <StatTile label="Referrals, 12 months" value={councilStats.referrals12m.toLocaleString("en-IN")} note={`${Math.round(councilStats.referrals12m / councilStats.members)} per member`} />
      </StatGrid>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card title="Referrals per week">
          <MiniBars data={weeklyTrend.map((w) => ({ label: w.week, value: w.referrals }))} />
        </Card>
        <Card title="Closed business per week (₹ lakh)">
          <MiniBars data={weeklyTrend.map((w) => ({ label: w.week, value: w.business }))} />
        </Card>
      </div>

      <Card title="Chapter comparison" pad={false}>
        <TableWrap>
          <table className="tbl">
            <thead>
              <tr>
                <th scope="col">Chapter</th>
                <th scope="col" className="num">Members</th>
                <th scope="col" className="num">Seat fill</th>
                <th scope="col" className="num">Referrals per member, 6 months</th>
                <th scope="col" className="num">Business per member, 6 months</th>
                <th scope="col" className="num">Attendance</th>
              </tr>
            </thead>
            <tbody>
              {chapters.map((c) => (
                <tr key={c.slug}>
                  <th scope="row">{c.name}</th>
                  <td className="num">{c.members}</td>
                  <td className="num">{Math.round((c.members / c.seats) * 100)}%</td>
                  <td className="num">{(c.referrals6m / c.members).toFixed(1)}</td>
                  <td className="num">{inrShort(Math.round(c.business6m / c.members))}</td>
                  <td className="num">{c.attendance}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </TableWrap>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card title="Tier distribution">
          <div className="flex flex-col gap-4">
            {tiers.map((t) => (
              <Bar
                key={t.tier}
                label={t.tier}
                value={members.filter((m) => tierOf(m.score) === t.tier).length}
                max={members.length}
                detail={`KOIN Score ${t.band}`}
              />
            ))}
            <p className="text-[13px] text-mute">Counted over the {members.length} members in the sample data.</p>
          </div>
        </Card>

        <Card title="Top 5 givers, all chapters">
          <ol className="flex flex-col gap-4">
            {topGivers.map((m, i) => (
              <li key={m.slug} className="flex items-center gap-3">
                <span className="w-4 shrink-0 text-sm font-semibold text-mute tabular-nums">{i + 1}</span>
                <div className="min-w-0 flex-1">
                  <PersonRow
                    name={m.name}
                    sub={`${chapterBySlug(m.chapter)?.name} · ${m.given} referrals given · ${inrShort(m.businessGiven)} closed`}
                    right={<TierChip score={m.score} />}
                  />
                </div>
              </li>
            ))}
          </ol>
        </Card>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatTile label="Member retention" value={`${councilStats.retention}%`} note={`${growth.renewalsDue} renewals due this month`} tone="warning" />
        <StatTile label="Guest conversion" value={`${councilStats.conversion}%`} note={`${growth.joinedFromGuests} of ${growth.guestsQuarter} guests joined`} tone="success" />
        <StatTile label="Guests per week" value={String(councilStats.guestsPerWeek)} note="Across all chapters" />
        <StatTile label="Open seats" value={String(chapters.reduce((n, c) => n + c.seats - c.members, 0))} note="Room to grow without a new chapter" />
      </div>

      <DemoNote>Demo data. Every figure on this page is invented.</DemoNote>
    </>
  );
}
