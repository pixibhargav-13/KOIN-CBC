"use client";

import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { Card, StatGrid, StatTile, Status, TableWrap } from "@/components/ui";
import { toast } from "@/components/toaster";
import { inr, invoices as seed, me } from "@/lib/data";

const PAID_BEFORE = 52038; // paid this year before this visit, including GST
const methods = [
  { id: "upi", label: "UPI", hint: "Approve the request in your UPI app." },
  { id: "card", label: "Card", hint: "You enter card details on the bank's secure page." },
] as const;

/** Dues banner, totals and invoice table. "Pay now" marks the invoice paid on this screen only. */
export function Billing() {
  const [list, setList] = useState(seed);
  const [sheet, setSheet] = useState(false);
  const [method, setMethod] = useState<(typeof methods)[number]["id"]>("upi");

  const due = list.filter((i) => i.status === "Due");
  const dueTotal = due.reduce((a, i) => a + i.amount + i.gst, 0);
  const paidNow = list.filter((i, n) => i.status === "Paid" && seed[n].status !== "Paid").reduce((a, i) => a + i.amount + i.gst, 0);

  useEffect(() => {
    if (!sheet) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setSheet(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [sheet]);

  const pay = () => {
    const ids = due.map((d) => d.id);
    setList((l) => l.map((i) => (ids.includes(i.id) ? { ...i, status: "Paid" } : i)));
    setSheet(false);
    toast(`Payment of ${inr(dueTotal)} received. ${ids.join(", ")} marked Paid`);
  };

  return (
    <>
      {due.length > 0 ? (
        <div className="card flex flex-wrap items-center justify-between gap-4 border-warning-bg bg-warning-bg p-5">
          <div className="flex flex-col gap-1">
            <span className="text-sm font-semibold text-warning">{inr(dueTotal)} is due</span>
            <span className="text-sm text-ink-2">{due.map((d) => d.item).join(", ")}</span>
          </div>
          <button type="button" className="btn btn-primary" onClick={() => setSheet(true)}>Pay now by UPI or card</button>
        </div>
      ) : (
        <div className="card flex flex-wrap items-center gap-3 border-success-bg bg-success-bg p-5" role="status">
          <span className="text-sm font-semibold text-success">Nothing is due.</span>
          <span className="text-sm text-ink-2">Your next charge is meeting fees on 1 Jan.</span>
        </div>
      )}

      <StatGrid>
        <StatTile label="Membership" value="Active" note={`renews ${me.renewal}`} tone="success" />
        <StatTile label="Paid this year" value={inr(PAID_BEFORE + paidNow)} note="including GST" />
        <StatTile label="Due now" value={inr(dueTotal)} note={due.length ? `${due.length} ${due.length === 1 ? "invoice" : "invoices"}` : "all paid"} tone={due.length ? "warning" : "success"} />
        <StatTile label="Next charge" value={inr(10738)} note="Meeting fees, 1 Jan" />
      </StatGrid>

      <Card title="Invoices" pad={false}>
        <TableWrap>
          <table className="tbl">
            <thead>
              <tr><th scope="col">Invoice</th><th scope="col">For</th><th scope="col">Date</th><th scope="col" className="num">Amount</th><th scope="col" className="num">GST 18%</th><th scope="col" className="num">Total</th><th scope="col">Status</th><th scope="col"><span className="sr-only">Download</span></th></tr>
            </thead>
            <tbody>
              {list.map((i) => (
                <tr key={i.id}>
                  <th scope="row" className="whitespace-nowrap">{i.id}</th>
                  <td>{i.item}</td>
                  <td className="whitespace-nowrap">{i.date}</td>
                  <td className="num">{inr(i.amount)}</td>
                  <td className="num">{inr(i.gst)}</td>
                  <td className="num font-medium">{inr(i.amount + i.gst)}</td>
                  <td><Status>{i.status}</Status></td>
                  <td>
                    {i.status === "Upcoming" ? (
                      <span className="text-[13px] text-mute">On 1 Jan</span>
                    ) : (
                      <button type="button" className="link cursor-pointer text-sm" data-action="print" data-toast={`${i.id}: choose Save as PDF in the print dialog`} aria-label={`Download ${i.id} as PDF`}>PDF</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </TableWrap>
      </Card>

      {sheet && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-navy-deep/50 p-4 sm:items-center print:hidden" onClick={() => setSheet(false)}>
          <div role="dialog" aria-modal="true" aria-labelledby="pay-title" className="pop-in card flex w-full max-w-[420px] flex-col gap-5 p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-3">
              <div className="flex flex-col gap-1">
                <h2 id="pay-title" className="text-lg font-bold">Pay your dues</h2>
                <p className="text-[13px] text-mute">A GST invoice is emailed as soon as the payment goes through.</p>
              </div>
              <button type="button" aria-label="Close" className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-lg text-mute hover:bg-soft hover:text-ink" onClick={() => setSheet(false)}><X size={18} aria-hidden="true" /></button>
            </div>

            <ul className="flex flex-col gap-2 rounded-[10px] bg-soft p-4 text-sm">
              {due.map((d) => (
                <li key={d.id} className="flex items-baseline justify-between gap-3">
                  <span>{d.item}<span className="block text-[13px] text-mute">{d.id} · {inr(d.amount)} + {inr(d.gst)} GST</span></span>
                  <span className="font-semibold tabular-nums">{inr(d.amount + d.gst)}</span>
                </li>
              ))}
            </ul>

            <fieldset className="flex flex-col gap-2">
              <legend className="mb-2 text-[13px] font-medium text-ink-2">Pay with</legend>
              <div className="grid grid-cols-2 gap-2">
                {methods.map((m) => (
                  <label key={m.id} htmlFor={`pay-${m.id}`} className={`flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg text-sm ${method === m.id ? "border-2 border-navy font-semibold" : "border border-hairline-input"}`}>
                    <input id={`pay-${m.id}`} type="radio" name="method" checked={method === m.id} onChange={() => setMethod(m.id)} />{m.label}
                  </label>
                ))}
              </div>
              <p className="text-[13px] text-mute">{methods.find((m) => m.id === method)?.hint} This demo takes no real payment.</p>
            </fieldset>

            <div className="flex flex-wrap gap-2.5">
              <button type="button" className="btn btn-primary flex-1" onClick={pay} autoFocus>Pay {inr(dueTotal)}</button>
              <button type="button" className="btn btn-secondary" onClick={() => setSheet(false)}>Not now</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
