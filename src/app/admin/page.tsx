import type { Metadata } from "next";
import { ArrowLink, Card, DemoNote, PageHeader, StatGrid, StatTile, TableWrap } from "@/components/ui";
import { auditLog, chapters, councilStats, inrShort } from "@/lib/data";
import { chapterHealth } from "./_data";
import { Decisions } from "./decisions";

export const metadata: Metadata = { title: "Overview" };

export default function AdminOverview() {
  const league = [...chapters].sort((a, b) => b.business6m - a.business6m);

  return (
    <>
      <PageHeader title="Council overview" sub="All chapters at a glance. Decisions waiting on head office come first." />

      <Decisions />

      <StatGrid>
        <StatTile label="Members" value={String(councilStats.members)} note={`Across ${councilStats.chapters} chapters`} />
        <StatTile label="Chapters" value={String(councilStats.chapters)} note="1 launch request waiting" tone="warning" />
        <StatTile label="Business passed, 12 months" value={inrShort(councilStats.business12m)} note="Closed business thanked" tone="success" />
        <StatTile label="Referrals, 12 months" value={councilStats.referrals12m.toLocaleString("en-IN")} note={`${councilStats.retention}% member retention`} />
      </StatGrid>

      <Card title="Chapter league table" action={<ArrowLink href="/admin/chapters">All chapters</ArrowLink>} pad={false}>
        <TableWrap>
          <table className="tbl">
            <thead>
              <tr>
                <th scope="col">Chapter</th>
                <th scope="col" className="num">Members / seats</th>
                <th scope="col" className="num">Referrals, 6 months</th>
                <th scope="col" className="num">Business, 6 months</th>
                <th scope="col" className="num">Attendance</th>
                <th scope="col">President</th>
                <th scope="col">Health</th>
              </tr>
            </thead>
            <tbody>
              {league.map((c, i) => {
                const h = chapterHealth(c);
                return (
                  <tr key={c.slug}>
                    <th scope="row">
                      <span className="text-mute tabular-nums">{i + 1}.</span> {c.name}
                    </th>
                    <td className="num">{c.members} / {c.seats}</td>
                    <td className="num">{c.referrals6m}</td>
                    <td className="num">{inrShort(c.business6m)}</td>
                    <td className="num">{c.attendance}%</td>
                    <td>{c.president}</td>
                    <td><span className={`chip ${h.tone}`}>{h.label}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </TableWrap>
      </Card>

      <Card title="Recent audit entries" action={<ArrowLink href="/admin/audit">Full audit log</ArrowLink>} pad={false}>
        <TableWrap>
          <table className="tbl">
            <thead>
              <tr>
                <th scope="col">Who</th>
                <th scope="col">What</th>
                <th scope="col">Scope</th>
                <th scope="col">When</th>
              </tr>
            </thead>
            <tbody>
              {auditLog.map((a) => (
                <tr key={a.when + a.who}>
                  <th scope="row">{a.who}</th>
                  <td>{a.what}</td>
                  <td><span className="chip chip-neutral">{a.scope}</span></td>
                  <td className="whitespace-nowrap text-mute">{a.when}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </TableWrap>
      </Card>

      <DemoNote>Demo data. Decisions are kept on this screen only and reset when the page reloads.</DemoNote>
    </>
  );
}
