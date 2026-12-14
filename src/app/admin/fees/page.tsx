import type { Metadata } from "next";
import { Card, DemoNote, PageHeader, StatGrid, StatTile, TableWrap } from "@/components/ui";
import { inr } from "@/lib/data";
import { coupons, payments, paymentTone } from "../_data";
import { FeePlans } from "./fee-plans";

export const metadata: Metadata = { title: "Fees & payments" };

export default function AdminFees() {
  const sum = (status: string) => payments.filter((p) => p.status === status).reduce((n, p) => n + p.amount, 0);
  const count = (status: string) => payments.filter((p) => p.status === status).length;
  const settled = sum("Settled");
  const gst = Math.round(settled - settled / 1.18);

  return (
    <>
      <PageHeader title="Fees & payments" sub="Fee plans, gateway reconciliation and coupons for all chapters." />

      <StatGrid>
        <StatTile label="Pending at gateway" value={inr(sum("Pending"))} note={`${count("Pending")} payments to reconcile`} tone="warning" />
        <StatTile label="Settled, last 30 days" value={inr(settled)} note={`${count("Settled")} payments`} tone="success" />
        <StatTile label="GST collected" value={inr(gst)} note="18% within settled payments" />
        <StatTile label="Refunded" value={inr(sum("Refunded"))} note="1 refund request waiting" tone="warning" />
      </StatGrid>

      <Card title="Payment reconciliation" pad={false}>
        <TableWrap>
          <table className="tbl">
            <thead>
              <tr>
                <th scope="col">Date</th>
                <th scope="col">Member</th>
                <th scope="col">Item</th>
                <th scope="col" className="num">Amount</th>
                <th scope="col">Gateway ref</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((p) => (
                <tr key={p.ref}>
                  <th scope="row" className="whitespace-nowrap">{p.date}</th>
                  <td>
                    <span className="flex flex-col gap-0.5">
                      <span>{p.member}</span>
                      <span className="text-xs text-mute">{p.chapter}</span>
                    </span>
                  </td>
                  <td>{p.item}</td>
                  <td className="num">{inr(p.amount)}</td>
                  <td className="text-[13px] text-mute">{p.ref}</td>
                  <td><span className={`chip ${paymentTone[p.status]}`}>{p.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </TableWrap>
        <p className="border-t border-hairline px-5 py-4 text-[13px] text-mute">
          Amounts include GST. Arjun Rana paid the 4 Dec guest visit twice; the refund request is on the overview page.
        </p>
      </Card>

      <FeePlans />

      <Card title="Coupons" pad={false}>
        <TableWrap>
          <table className="tbl">
            <thead>
              <tr>
                <th scope="col">Code</th>
                <th scope="col">What it does</th>
                <th scope="col" className="num">Used</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {coupons.map((c) => (
                <tr key={c.code}>
                  <th scope="row">{c.code}</th>
                  <td className="min-w-[240px]">{c.what}</td>
                  <td className="num">{c.used} / {c.limit}</td>
                  <td><span className={`chip ${c.status === "Active" ? "chip-success" : "chip-neutral"}`}>{c.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </TableWrap>
      </Card>

      <DemoNote>Demo data. No payment gateway is connected; fee changes stay on this screen.</DemoNote>
    </>
  );
}
