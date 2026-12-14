import type { Metadata } from "next";
import { Card, PageHeader, StatGrid, StatTile, TableWrap } from "@/components/ui";
import { inr } from "@/lib/data";
import { duesRows, expenses, finance, income } from "../_data";
import { ExportCsv } from "../export-csv";
import { DuesTable } from "./dues-table";

export const metadata: Metadata = { title: "Finance" };

export default function FinancePage() {
  const totalIn = income.reduce((s, r) => s + r.amount, 0);
  const totalOut = expenses.reduce((s, r) => s + r.amount, 0);
  const overdue = duesRows.filter((d) => d.status === "Overdue").length;
  const unpaid = duesRows.filter((d) => d.status !== "Paid").length;

  const statement = [
    ["Chapter Pinnacle statement", "Oct-Dec 2026"],
    [],
    ["Item", "Type", "Amount (INR)"],
    ...income.map((r) => [r.item, "Income", r.amount]),
    ...expenses.map((r) => [r.item, "Expense", r.amount]),
    ["Total income", "", totalIn],
    ["Total expenses", "", totalOut],
    ["Surplus carried to the chapter fund", "", totalIn - totalOut],
    [],
    ["Member", "Dues status", "Amount due (INR)"],
    ...duesRows.map((d) => [d.member.name, d.status, d.amount]),
  ];

  return (
    <>
      <PageHeader title="Finance" sub="Quarter Oct–Dec 2026 · Treasurer: Karan Mehta">
        <ExportCsv filename="pinnacle-statement-oct-dec-2026.csv" rows={statement}>Download statement</ExportCsv>
      </PageHeader>

      <StatGrid>
        <StatTile label="Outstanding" value={inr(finance.outstanding)} note={`${unpaid} members, ${overdue} overdue`} tone="danger" />
        <StatTile label="Dues collected" value={inr(finance.duesCollected)} note="Membership and meeting fees" tone="success" />
        <StatTile label="Meeting fees this quarter" value={inr(finance.meetingFees)} note="39 of 41 members paid" />
        <StatTile label="Venue cost" value={inr(finance.venueCost)} note="13 meetings at ₹22,000" />
      </StatGrid>

      <DuesTable />

      <Card title="Income and expenses this quarter" pad={false}>
        <TableWrap>
          <table className="tbl">
            <thead>
              <tr>
                <th scope="col">Item</th>
                <th scope="col">Type</th>
                <th scope="col" className="num">Amount</th>
              </tr>
            </thead>
            <tbody>
              {income.map((r) => (
                <tr key={r.item}>
                  <th scope="row">{r.item}</th>
                  <td><span className="chip chip-success">Income</span></td>
                  <td className="num">{inr(r.amount)}</td>
                </tr>
              ))}
              {expenses.map((r) => (
                <tr key={r.item}>
                  <th scope="row">{r.item}</th>
                  <td><span className="chip chip-neutral">Expense</span></td>
                  <td className="num">{inr(r.amount)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th scope="row" colSpan={2} className="border-t border-b-0 border-hairline">Total income</th>
                <td className="num border-t border-b-0 border-hairline font-semibold">{inr(totalIn)}</td>
              </tr>
              <tr>
                <th scope="row" colSpan={2} className="border-b-0">Total expenses</th>
                <td className="num border-b-0 font-semibold">{inr(totalOut)}</td>
              </tr>
              <tr>
                <th scope="row" colSpan={2} className="border-b-0">Surplus carried to the chapter fund</th>
                <td className="num border-b-0 font-[family-name:var(--font-display)] text-[17px] font-bold">{inr(totalIn - totalOut)}</td>
              </tr>
            </tfoot>
          </table>
        </TableWrap>
      </Card>
    </>
  );
}
