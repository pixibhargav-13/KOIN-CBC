import type { Metadata } from "next";
import { Bar, Card, PageHeader, TableWrap } from "@/components/ui";
import { inrShort, myChapter, weeklyTrend } from "@/lib/data";
import { scorecard } from "../_data";
import { ExportCsv } from "../export-csv";

export const metadata: Metadata = { title: "Reports" };

export default function ReportsPage() {
  const below = scorecard.filter((s) => !s.ok);
  const sizeTarget = 45;
  const sizeOk = myChapter.members >= sizeTarget;
  const totalReferrals = weeklyTrend.reduce((s, w) => s + w.referrals, 0);
  const totalBusiness = weeklyTrend.reduce((s, w) => s + w.business, 0);

  const sheet = [
    ["Chapter Pinnacle scorecard", "Rolling 6 months"],
    [],
    ["Measure", "Actual", "Target", "Status"],
    ["Chapter size", myChapter.members, `${sizeTarget} members`, sizeOk ? "On target" : "Below target"],
    ...scorecard.map((s) => [s.measure, s.actual, s.target, s.ok ? "On target" : "Below target"]),
    [],
    ["Week", "Referrals", "Referrals per member", "Closed business (INR)"],
    ...weeklyTrend.map((w) => [w.week, w.referrals, (w.referrals / myChapter.members).toFixed(2), Math.round(w.business * 100000)]),
  ];

  return (
    <>
      <PageHeader title="Chapter scorecard" sub="Chapter Pinnacle · rolling 6 months, measured against council targets">
        <ExportCsv filename="pinnacle-scorecard.csv" rows={sheet}>Export to Excel</ExportCsv>
        <button type="button" className="btn btn-primary" data-action="print" data-toast="Choose Save as PDF in the print dialog">Download PDF</button>
      </PageHeader>

      <Card title="Below target" action={<span className="chip chip-warning">{below.length + (sizeOk ? 0 : 1)} measures</span>}>
        <ul className="flex flex-col gap-2.5 text-sm">
          {!sizeOk && <li><span className="font-semibold">Chapter size:</span> {myChapter.members} members against a target of {sizeTarget}. {myChapter.openCategories.length} categories are open.</li>}
          {below.map((s) => (
            <li key={s.measure}><span className="font-semibold">{s.measure}:</span> {s.actual} against a target of {s.target}.</li>
          ))}
        </ul>
      </Card>

      <div className="grid gap-6 lg:grid-cols-[1fr_1.6fr] lg:items-start">
        <Card title="Chapter size" action={<span className={`chip ${sizeOk ? "chip-success" : "chip-warning"}`}>{sizeOk ? "On target" : "Below target"}</span>}>
          <div className="flex flex-col gap-5">
            <Bar label="Members against seats" value={myChapter.members} max={myChapter.seats} detail={`${myChapter.seats - myChapter.members} seats open · target ${sizeTarget} members`} />
            <Bar label="Members against target" value={myChapter.members} max={sizeTarget} detail="Net 4 new members needed this term" />
          </div>
        </Card>

        <Card title="Scorecard" pad={false}>
          <TableWrap>
            <table className="tbl">
              <thead>
                <tr>
                  <th scope="col">Measure</th>
                  <th scope="col" className="num">Actual</th>
                  <th scope="col">Target</th>
                  <th scope="col">Status</th>
                </tr>
              </thead>
              <tbody>
                {scorecard.map((s) => (
                  <tr key={s.measure}>
                    <th scope="row">{s.measure}</th>
                    <td className="num font-semibold">{s.actual}</td>
                    <td className="whitespace-nowrap text-ink-2">{s.target}</td>
                    <td><span className={`chip ${s.ok ? "chip-success" : "chip-warning"}`}>{s.ok ? "On target" : "Below target"}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </TableWrap>
        </Card>
      </div>

      <Card title="Last 6 weeks" pad={false}>
        <TableWrap>
          <table className="tbl">
            <thead>
              <tr>
                <th scope="col">Week</th>
                <th scope="col" className="num">Referrals</th>
                <th scope="col" className="num">Referrals per member</th>
                <th scope="col" className="num">Closed business</th>
              </tr>
            </thead>
            <tbody>
              {weeklyTrend.map((w) => (
                <tr key={w.week}>
                  <th scope="row">{w.week}</th>
                  <td className="num">{w.referrals}</td>
                  <td className="num">{(w.referrals / myChapter.members).toFixed(2)}</td>
                  <td className="num">{inrShort(Math.round(w.business * 100000))}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th scope="row" className="border-t border-b-0 border-hairline">6-week total</th>
                <td className="num border-t border-b-0 border-hairline font-semibold">{totalReferrals}</td>
                <td className="num border-t border-b-0 border-hairline font-semibold">{(totalReferrals / weeklyTrend.length / myChapter.members).toFixed(2)} avg</td>
                <td className="num border-t border-b-0 border-hairline font-semibold">{inrShort(Math.round(totalBusiness * 100000))}</td>
              </tr>
            </tfoot>
          </table>
        </TableWrap>
      </Card>
    </>
  );
}
