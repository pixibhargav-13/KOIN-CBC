"use client";

import { useState } from "react";
import { Status, TableWrap } from "@/components/ui";
import { inr, me, membersOf, referrals as seed, type Referral, type ReferralStatus } from "@/lib/data";

const pipeline: ReferralStatus[] = ["New", "Contacted", "Meeting set", "Quote sent", "Closed", "Lost"];
const warmths = ["Cool", "Warm", "Hot"] as const;

export function ReferralsBoard() {
  const [list, setList] = useState<Referral[]>(seed);
  const [tab, setTab] = useState<"received" | "given">("received");
  const [warmth, setWarmth] = useState<(typeof warmths)[number]>("Hot");
  const [sent, setSent] = useState<string | null>(null);
  const colleagues = membersOf(me.chapter).filter((x) => x.slug !== me.slug);

  const rows = list.filter((r) => (tab === "received" ? r.to === me.name : r.from === me.name));
  const count = (s: ReferralStatus) => rows.filter((r) => r.status === s).length;

  // Receiver moves a referral one step along the pipeline (demo: local state only).
  const advance = (id: string) =>
    setList((l) =>
      l.map((r) => {
        if (r.id !== id) return r;
        const next = pipeline[Math.min(pipeline.indexOf(r.status) + 1, 4)];
        return { ...r, status: next, value: next === "Closed" ? (r.value ?? 250000) : r.value };
      }),
    );

  const give = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const to = String(f.get("to"));
    setList((l) => [
      { id: `R-${1045 + l.length}`, from: me.name, to, contact: String(f.get("contact")), need: String(f.get("need")), warmth, when: "Just now", status: "New" },
      ...l,
    ]);
    setSent(to);
    setTab("given");
    e.currentTarget.reset();
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="inline-flex gap-1 self-start rounded-full bg-[#e9edf3] p-1" role="tablist" aria-label="Referral direction">
        {(["received", "given"] as const).map((t) => (
          <button
            key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => setTab(t)}
            className={`min-h-10 cursor-pointer rounded-full px-5 text-sm capitalize ${tab === t ? "bg-white font-semibold text-ink" : "font-medium text-ink-2"}`}
          >
            {t} · {list.filter((r) => (t === "received" ? r.to === me.name : r.from === me.name)).length}
          </button>
        ))}
      </div>

      <div className="grid items-start gap-5 xl:grid-cols-[1fr_360px]">
        <div className="flex min-w-0 flex-col gap-5">
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
            {pipeline.map((s) => (
              <div key={s} className="card flex flex-col gap-1.5 p-4">
                <span className="text-[13px] text-mute">{s}</span>
                <span className={`font-[family-name:var(--font-display)] text-2xl font-bold ${s === "Closed" ? "text-success" : s === "Lost" ? "text-mute" : ""}`}>{count(s)}</span>
              </div>
            ))}
          </div>

          <div className="card">
            <TableWrap>
              <table className="tbl">
                <thead>
                  <tr>
                    <th scope="col">{tab === "received" ? "From" : "To"}</th>
                    <th scope="col">Contact and need</th>
                    <th scope="col">Warmth</th>
                    <th scope="col">When</th>
                    <th scope="col">Status</th>
                    <th scope="col" className="num">Value</th>
                    <th scope="col"><span className="sr-only">Action</span></th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.id}>
                      <th scope="row">{tab === "received" ? r.from : r.to}</th>
                      <td>
                        <span className="block font-medium">{r.contact}</span>
                        <span className="block text-[13px] text-mute">{r.need}</span>
                      </td>
                      <td>{r.warmth}</td>
                      <td className="whitespace-nowrap">{r.when}</td>
                      <td><Status>{r.status}</Status>{r.note && <span className="ml-2 text-[13px] text-mute">{r.note}</span>}</td>
                      <td className="num">{r.value ? inr(r.value) : "—"}</td>
                      <td>
                        {tab === "received" && !["Closed", "Lost"].includes(r.status) && (
                          <button type="button" className="btn btn-secondary min-h-10 px-4" onClick={() => advance(r.id)}>
                            {r.status === "Quote sent" ? "Mark closed" : "Move on"}
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </TableWrap>
          </div>
        </div>

        <form onSubmit={give} className="card flex flex-col gap-4 p-6">
          <div className="flex flex-col gap-1">
            <h2 className="text-lg font-bold">Give a referral</h2>
            <p className="text-[13px] text-mute">Takes under a minute. The member is notified on WhatsApp.</p>
          </div>
          {sent && <p className="rounded-lg bg-success-bg px-3.5 py-2.5 text-[13px] font-medium text-success" role="status">Referral sent to {sent}.</p>}
          <label className="field" htmlFor="r-to">To member
            <select id="r-to" name="to" required>
              {colleagues.map((c) => <option key={c.slug} value={c.name}>{c.name} · {c.category}</option>)}
            </select>
          </label>
          <label className="field" htmlFor="r-contact">Contact name
            <input id="r-contact" name="contact" type="text" required placeholder="Who should they call?" />
          </label>
          <label className="field" htmlFor="r-phone">Contact phone
            <input id="r-phone" name="phone" type="tel" placeholder="+91" />
          </label>
          <label className="field" htmlFor="r-need">What do they need?
            <textarea id="r-need" name="need" rows={3} required placeholder="One or two lines is enough" />
          </label>
          <fieldset className="flex flex-col gap-2">
            <legend className="mb-2 text-[13px] font-medium text-ink-2">How warm is it?</legend>
            <div className="grid grid-cols-3 gap-2">
              {warmths.map((w) => (
                <label key={w} htmlFor={`w-${w}`} className={`flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-lg text-sm ${warmth === w ? "border-2 border-navy font-semibold" : "border border-hairline-input"}`}>
                  <input id={`w-${w}`} type="radio" name="warmth" className="sr-only" checked={warmth === w} onChange={() => setWarmth(w)} />
                  {w}
                </label>
              ))}
            </div>
          </fieldset>
          <label htmlFor="r-told" className="flex items-start gap-2.5 text-sm leading-snug text-ink-2">
            <input id="r-told" type="checkbox" defaultChecked className="mt-0.5 size-4" />
            I have told the contact to expect a call
          </label>
          <button type="submit" className="btn btn-primary">Send referral</button>
        </form>
      </div>
    </div>
  );
}
