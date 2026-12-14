"use client";

import { useState, type FormEvent } from "react";
import { Card, StatGrid, StatTile, Status, TableWrap } from "@/components/ui";
import { toast } from "@/components/toaster";
import { agenda, inrShort, meetings } from "@/lib/data";

type Rsvp = "none" | "attending" | "substitute-form" | "substitute" | "absent";
const rsvpLabel: Record<Rsvp, string> = { none: "No reply yet", attending: "RSVP yes", "substitute-form": "No reply yet", substitute: "Substitute", absent: "Absent" };

/** Next-meeting RSVP, agenda, attendance totals and history. The RSVP stays on this screen only. */
export function MeetingsBoard() {
  const next = meetings[0];
  const [rsvp, setRsvp] = useState<Rsvp>("none");
  const [sub, setSub] = useState({ name: "", phone: "" });
  const [subName, setSubName] = useState("");
  const [error, setError] = useState("");

  const choose = (r: Rsvp, message?: string) => { setRsvp(r); setError(""); if (message) toast(message); };

  const sendSub = (e: FormEvent) => {
    e.preventDefault();
    if (!sub.name.trim()) return setError("Enter your substitute's name.");
    if (sub.phone.replace(/\D/g, "").length < 10) return setError("Enter a phone number with at least 10 digits.");
    setSubName(sub.name.trim());
    choose("substitute", `${sub.name.trim()} will attend in your place on ${next.date}`);
  };

  const change = <button type="button" className="cursor-pointer self-start text-sm font-semibold text-gold-btn underline underline-offset-4 hover:text-white" onClick={() => choose("none")}>Change my reply</button>;

  return (
    <>
      <div className="grid gap-5 xl:grid-cols-[1.2fr_1fr]">
        <div className="flex flex-col gap-4 rounded-[14px] bg-navy p-6">
          <span className="text-xs font-semibold tracking-[1.2px] text-on-navy uppercase">Next meeting · {next.day}, {next.date}</span>
          <h2 className="text-2xl font-bold text-white">Feature presentation: {next.feature}</h2>
          <p className="text-sm leading-relaxed text-[#c9d5e8]">
            Check-in opens at 7:00 AM. Scan the QR code on the screen when you arrive; after 7:40 AM you are marked late.
          </p>

          {rsvp === "none" && (
            <div className="flex flex-wrap gap-2.5">
              <button type="button" className="btn btn-gold" onClick={() => choose("attending", `You are attending on ${next.day}, ${next.date}`)}>I will attend</button>
              <button type="button" className="btn btn-ghost-navy" onClick={() => choose("substitute-form")}>Send a substitute</button>
              <button type="button" className="btn btn-ghost-navy" onClick={() => choose("absent", "Marked as not attending. This uses your last absence")}>I cannot attend</button>
            </div>
          )}

          {rsvp === "attending" && (
            <div className="flex flex-col gap-2" role="status">
              <span className="chip self-start bg-gold-btn text-navy">You are attending</span>
              <span className="text-sm text-[#c9d5e8]">Your seat is counted. Bring your referrals and one guest if you can.</span>
              {change}
            </div>
          )}

          {rsvp === "substitute-form" && (
            <form onSubmit={sendSub} noValidate className="flex flex-col gap-3 rounded-[10px] bg-white p-4">
              <span className="text-sm font-semibold">Who is coming in your place?</span>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="field" htmlFor="sub-name">Substitute&apos;s name<input id="sub-name" type="text" autoComplete="off" value={sub.name} onChange={(e) => { setSub({ ...sub, name: e.target.value }); setError(""); }} /></label>
                <label className="field" htmlFor="sub-phone">Phone<input id="sub-phone" type="tel" placeholder="+91" autoComplete="off" value={sub.phone} onChange={(e) => { setSub({ ...sub, phone: e.target.value }); setError(""); }} /></label>
              </div>
              <p className="text-[13px] text-mute">A substitute does not count as an absence. They cannot be from a profession already seated in the chapter.</p>
              {error && <p className="text-[13px] font-medium text-danger" role="alert">{error}</p>}
              <div className="flex flex-wrap gap-2.5">
                <button type="submit" className="btn btn-primary min-h-10 px-4">Confirm substitute</button>
                <button type="button" className="btn btn-secondary min-h-10 px-4" onClick={() => choose("none")}>Back</button>
              </div>
            </form>
          )}

          {rsvp === "substitute" && (
            <div className="flex flex-col gap-2" role="status">
              <span className="chip self-start bg-navy-hover text-white">Substitute confirmed</span>
              <span className="text-sm text-[#c9d5e8]">{subName} will attend in your place and has the venue details on WhatsApp.</span>
              {change}
            </div>
          )}

          {rsvp === "absent" && (
            <div className="flex flex-col gap-2" role="status">
              <span className="chip chip-warning self-start">You are not attending</span>
              <span className="text-sm text-[#c9d5e8]">This uses your third and last absence until 31 March. Sending a substitute avoids it.</span>
              {change}
            </div>
          )}
        </div>

        <Card title="Agenda, 90 minutes">
          <ol className="flex flex-col gap-2.5">
            {agenda.map((a, i) => (
              <li key={a.item} className="flex items-baseline justify-between gap-3 text-sm">
                <span><span className="mr-2 text-mute tabular-nums">{i + 1}.</span>{a.item}</span>
                <span className="shrink-0 text-mute tabular-nums">{a.mins} min</span>
              </li>
            ))}
          </ol>
        </Card>
      </div>

      <StatGrid>
        <StatTile label="Attendance this half-year" value="22 / 24" note="92%" />
        <StatTile label="Absences used" value={rsvp === "absent" ? "3 of 3" : "2 of 3"} note={rsvp === "absent" ? "none left until 31 March" : "1 left until 31 March"} tone={rsvp === "absent" ? "danger" : "warning"} />
        <StatTile label="Substitutes sent" value={rsvp === "substitute" ? "2" : "1"} note="does not count as an absence" />
        <StatTile label="Late arrivals" value="0" note="two lates make one absence" tone="success" />
      </StatGrid>

      <Card title="Meeting history" pad={false}>
        <TableWrap>
          <table className="tbl">
            <thead>
              <tr><th scope="col">Date</th><th scope="col">Feature presentation</th><th scope="col" className="num">Present</th><th scope="col" className="num">Referrals</th><th scope="col" className="num">Closed business</th><th scope="col">My attendance</th></tr>
            </thead>
            <tbody>
              {meetings.map((mt, i) => (
                <tr key={mt.date}>
                  <th scope="row" className="whitespace-nowrap">{mt.day.slice(0, 3)}, {mt.date}</th>
                  <td>{mt.feature}</td>
                  <td className="num">{mt.present ?? "—"}</td>
                  <td className="num">{mt.referrals ?? "—"}</td>
                  <td className="num">{mt.business ? inrShort(mt.business) : "—"}</td>
                  <td><Status>{i === 0 ? rsvpLabel[rsvp] : mt.mine}</Status></td>
                </tr>
              ))}
            </tbody>
          </table>
        </TableWrap>
      </Card>
    </>
  );
}
