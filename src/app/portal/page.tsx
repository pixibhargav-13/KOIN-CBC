import Link from "next/link";
import { ArrowLink, Card, PageHeader, PersonRow, ScoreRing, StatGrid, StatTile, Status, TableWrap, TierChip } from "@/components/ui";
import { FirstName, NewMemberChecklist } from "./welcome";
import { asks, inrShort, me, meetings, myChapter, referrals, suggestedMeets } from "@/lib/data";

export const metadata = { title: "Dashboard" };

export default function Dashboard() {
  const waiting = referrals.filter((r) => r.to === me.name && !["Closed", "Lost"].includes(r.status));
  const next = meetings[0];
  return (
    <>
      <PageHeader title={<>Good morning, <FirstName fallback={me.name.split(" ")[0]} /></>} sub={`Week 24 of your term · ${myChapter.name}`}>
        <Link href="/portal/guests" className="btn btn-secondary">Invite a guest</Link>
        <Link href="/portal/closed-business" className="btn btn-secondary">Say thanks</Link>
        <Link href="/portal/referrals" className="btn btn-primary">Give a referral</Link>
      </PageHeader>

      <NewMemberChecklist />

      <div className="grid gap-5 xl:grid-cols-2">
        <div className="card flex flex-wrap items-center gap-6 p-6">
          <ScoreRing score={me.score} />
          <div className="flex min-w-[180px] flex-1 flex-col gap-2.5">
            <div className="flex items-center gap-2.5">
              <h2 className="text-[17px] font-bold">KOIN Score</h2>
              <TierChip score={me.score} />
            </div>
            <p className="text-sm leading-relaxed text-ink-2">
              Rolling 6 months. You are 7 points from Platinum. Two more guests this quarter gets you there.
            </p>
            <ArrowLink href="/portal/score">See how it is calculated</ArrowLink>
          </div>
        </div>

        <div className="flex flex-col gap-4 rounded-[14px] bg-navy p-6">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-semibold tracking-[1.2px] text-on-navy uppercase">Next meeting</span>
            <span className="chip bg-navy-hover text-white">In 2 days</span>
          </div>
          <h2 className="text-[22px] font-bold text-white">{next.day}, {myChapter.time.split(" – ")[0]} AM ·{myChapter.venue}</h2>
          <p className="text-sm leading-relaxed text-[#c9d5e8]">
            Feature presentation by {next.feature}. You have 1 guest registered.
          </p>
          <div className="flex flex-wrap gap-2.5">
            <Link href="/portal/meetings" className="btn btn-gold">I will attend</Link>
            <Link href="/portal/meetings" className="btn btn-ghost-navy">Send a substitute</Link>
          </div>
        </div>
      </div>

      <StatGrid>
        <StatTile label="Referrals given" value={String(me.given)} note="1.3 a week · above chapter average" tone="success" />
        <StatTile label="Referrals received" value={String(me.received)} note={`${waiting.length} still open`} />
        <StatTile label="Business I received" value={inrShort(me.businessGiven)} note="from 11 closed referrals" />
        <StatTile label="Attendance" value="22 / 24" note="1 absence left this half-year" tone="warning" />
      </StatGrid>

      <div className="grid items-start gap-5 xl:grid-cols-[1.25fr_1fr]">
        <Card title="Referrals waiting on you" action={<ArrowLink href="/portal/referrals">View all</ArrowLink>} pad={false}>
          <TableWrap>
            <table className="tbl">
              <thead>
                <tr><th scope="col">From</th><th scope="col">Contact</th><th scope="col">Warmth</th><th scope="col">Status</th></tr>
              </thead>
              <tbody>
                {waiting.map((r) => (
                  <tr key={r.id}>
                    <th scope="row">{r.from}</th>
                    <td>{r.contact}</td>
                    <td>{r.warmth}</td>
                    <td><Status>{r.status}</Status></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </TableWrap>
        </Card>

        <div className="flex flex-col gap-5">
          <Card title="Suggested one-to-ones">
            <div className="flex flex-col gap-4">
              {suggestedMeets.slice(0, 2).map((s, i) => (
                <PersonRow
                  key={s.name} name={s.name} gold={i === 1} sub={s.reason}
                  right={<Link href="/portal/one-to-ones" className="btn btn-secondary">Book</Link>}
                />
              ))}
            </div>
          </Card>
          <Card title="Asks from your chapter" action={<ArrowLink href="/portal/asks">Post an ask</ArrowLink>}>
            <div className="flex flex-col gap-3">
              {asks.filter((a) => a.chapter === "Pinnacle" && a.type === "Ask").slice(0, 2).map((a) => (
                <p key={a.text} className="text-sm leading-normal text-ink-2">
                  <strong className="text-ink">{a.by}</strong> wants: {a.text}
                </p>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}
