"use client";

import { useState, type FormEvent } from "react";
import { Card, StatGrid, StatTile, Status, TableWrap } from "@/components/ui";
import { toast } from "@/components/toaster";
import { closedBusiness as seed, inr, inrShort, me, membersOf, referrals } from "@/lib/data";

const CHAPTER_TOTAL = 42600000;
const NO_REF = "none";
const colleagues = membersOf(me.chapter).filter((x) => x.slug !== me.slug);
const quoted = referrals.filter((r) => r.to === me.name && r.status === "Quote sent");
const sum = (xs: { amount: number }[]) => xs.reduce((a, t) => a + t.amount, 0);

/** Thank-you history and the "Say thanks" form. New entries stay on this screen only. */
export function ThankYous() {
  const [list, setList] = useState(seed);
  const [thanked, setThanked] = useState<string[]>([]);
  const closable = quoted.filter((r) => !thanked.includes(r.id));

  const [to, setTo] = useState(quoted[0]?.from ?? colleagues[0].name);
  const [ref, setRef] = useState(quoted[0]?.id ?? NO_REF);
  const [amount, setAmount] = useState(quoted[0]?.value ? quoted[0].value.toLocaleString("en-IN") : "");
  const [note, setNote] = useState("The Vora family signed last week. Thank you, Neha.");
  const [error, setError] = useState("");

  const byMe = list.filter((t) => t.from === me.name);
  const toMe = list.filter((t) => t.to === me.name);
  const added = sum(list) - sum(seed);

  const pickRef = (id: string) => {
    setRef(id);
    const r = quoted.find((x) => x.id === id);
    if (r) { setTo(r.from); if (r.value) setAmount(r.value.toLocaleString("en-IN")); }
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const value = Number(amount.replace(/[^\d]/g, ""));
    if (!value) return setError("Enter the invoice value in rupees, for example 4,80,000.");
    if (!note.trim()) return setError("Add a line of thanks. It is read out at the meeting.");
    const linked = ref !== NO_REF;
    setList((l) => [
      { id: `T-${312 + l.length}`, from: me.name, to, amount: value, type: linked ? "New" : "Repeat", when: "Today", ref: linked ? ref : "—", note: note.trim() },
      ...l,
    ]);
    if (linked) setThanked((t) => [...t, ref]);
    setRef(NO_REF);
    setAmount("");
    setNote("");
    setError("");
    toast(`Thank-you of ${inr(value)} recorded for ${to}`);
  };

  return (
    <>
      <StatGrid>
        <StatTile label="I thanked others for" value={inrShort(sum(byMe))} note={`${byMe.length} thank-yous`} />
        <StatTile label="Others thanked me for" value={inrShort(sum(toMe))} note={`${toMe.length} thank-yous`} tone="success" />
        <StatTile label="Chapter total, 6 months" value={inrShort(CHAPTER_TOTAL + added)} note="41 members" />
        <StatTile label="Waiting to be thanked" value={String(closable.length)} note={closable.length ? "quotes that may have closed" : "nothing waiting"} tone={closable.length ? "warning" : "success"} />
      </StatGrid>

      <div className="grid items-start gap-5 xl:grid-cols-[1fr_360px]">
        <Card title="Thank-you history" pad={false}>
          {list.length === 0 ? (
            <p className="p-8 text-center text-sm text-mute">No thank-yous yet. Record the first one when a referral turns into paid work.</p>
          ) : (
            <TableWrap>
              <table className="tbl">
                <thead>
                  <tr><th scope="col">From</th><th scope="col">To</th><th scope="col">For</th><th scope="col">Type</th><th scope="col">Date</th><th scope="col" className="num">Amount</th></tr>
                </thead>
                <tbody>
                  {list.map((t) => (
                    <tr key={t.id}>
                      <th scope="row">{t.from}</th>
                      <td>{t.to}</td>
                      <td><span className="block">{t.note}</span><span className="block text-[13px] text-mute">{t.ref === "—" ? "No linked referral" : `Referral ${t.ref}`}</span></td>
                      <td><Status tone={t.type === "New" ? "chip-info" : "chip-neutral"}>{t.type}</Status></td>
                      <td className="whitespace-nowrap">{t.when}</td>
                      <td className="num font-medium">{inr(t.amount)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </TableWrap>
          )}
        </Card>

        <form onSubmit={submit} noValidate className="card flex flex-col gap-4 p-6">
          <div className="flex flex-col gap-1">
            <h2 className="text-lg font-bold">Say thanks</h2>
            <p className="text-[13px] text-mute">Record business you received because of a member.</p>
          </div>
          <label className="field" htmlFor="t-ref">Linked referral
            <select id="t-ref" value={ref} onChange={(e) => pickRef(e.target.value)}>
              {closable.map((r) => <option key={r.id} value={r.id}>{r.id} · {r.contact}</option>)}
              <option value={NO_REF}>No referral, repeat business</option>
            </select>
          </label>
          <label className="field" htmlFor="t-to">Thank which member?
            <select id="t-to" value={to} onChange={(e) => setTo(e.target.value)}>{colleagues.map((x) => <option key={x.slug}>{x.name}</option>)}</select>
          </label>
          <label className="field" htmlFor="t-amt">Invoice value (₹, before GST)
            <input id="t-amt" type="text" inputMode="numeric" value={amount} placeholder="4,80,000" onChange={(e) => { setAmount(e.target.value); setError(""); }} />
          </label>
          <label className="field" htmlFor="t-note">A line of thanks (read out at the meeting)
            <textarea id="t-note" rows={3} value={note} placeholder="Thank you for the introduction. The client signed last week." onChange={(e) => { setNote(e.target.value); setError(""); }} />
          </label>
          {error && <p className="rounded-lg bg-danger-bg px-3.5 py-2.5 text-[13px] font-medium text-danger" role="alert">{error}</p>}
          <button type="submit" className="btn btn-primary">Record closed business</button>
        </form>
      </div>
    </>
  );
}
