"use client";

import { useState, type FormEvent } from "react";
import { Card, StatGrid, StatTile, Status, TableWrap } from "@/components/ui";
import { toast } from "@/components/toaster";
import { guests, me, myChapter } from "@/lib/data";

const dates = ["18 Dec", "25 Dec", "1 Jan"];
const inviteLink = `https://koin.example/visit?chapter=${myChapter.slug}&invited-by=${me.slug}`;
const seed = guests.filter((g) => g.invitedBy === me.name);

/** My guests and the invite form. New invitations stay on this screen only. */
export function MyGuests() {
  const [mine, setMine] = useState(seed);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [business, setBusiness] = useState("");
  const [category, setCategory] = useState(myChapter.openCategories[0]);
  const [date, setDate] = useState(dates[0]);
  const [error, setError] = useState("");

  const added = mine.length - seed.length;
  const thursday = mine.filter((g) => g.meeting === dates[0] && g.status === "Registered");
  const applied = mine.filter((g) => g.status === "Applied");

  const invite = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return setError("Enter the guest's name.");
    if (phone.replace(/\D/g, "").length < 10) return setError("Enter a WhatsApp number with at least 10 digits.");
    if (mine.some((g) => g.name.toLowerCase() === name.trim().toLowerCase())) return setError("You have already invited this guest.");
    setMine((m) => [{ name: name.trim(), business: business.trim() || "Business not given", category, invitedBy: me.name, meeting: date, status: "Registered" }, ...m]);
    toast(`Invitation sent to ${name.trim()} on WhatsApp for ${date}`);
    setName(""); setPhone(""); setBusiness(""); setError("");
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(inviteLink);
      toast("Invite link copied");
    } catch {
      toast(`Copy did not work here. Your link: ${inviteLink}`);
    }
  };

  return (
    <>
      <StatGrid>
        <StatTile label="Guests I invited, 6 months" value={String(me.guests + added)} note={me.guests + added >= 5 ? "full score earned" : "5 earns full score"} tone={me.guests + added >= 5 ? "success" : "warning"} />
        <StatTile label="Registered for Thursday" value={String(thursday.length)} note={thursday.map((g) => g.name).join(", ") || "no one yet"} />
        <StatTile label="Applied after visiting" value={String(applied.length)} note={applied.map((g) => g.name).join(", ") || "no one yet"} tone="success" />
        <StatTile label="Open seats in my chapter" value={String(myChapter.seats - myChapter.members)} note="see wanted professions" />
      </StatGrid>

      <div className="grid items-start gap-5 xl:grid-cols-[1fr_360px]">
        <div className="flex min-w-0 flex-col gap-5">
          <Card title="My guests" pad={false}>
            {mine.length === 0 ? (
              <p className="p-8 text-center text-sm text-mute">You have not invited anyone yet. Use the form to invite your first guest.</p>
            ) : (
              <TableWrap>
                <table className="tbl">
                  <thead><tr><th scope="col">Guest</th><th scope="col">Profession</th><th scope="col">Meeting</th><th scope="col">Status</th><th scope="col"><span className="sr-only">Action</span></th></tr></thead>
                  <tbody>
                    {mine.map((g) => (
                      <tr key={g.name}>
                        <th scope="row">{g.name}<span className="block text-[13px] font-normal text-mute">{g.business}</span></th>
                        <td>{g.category}</td>
                        <td className="whitespace-nowrap">{g.meeting}</td>
                        <td><Status>{g.status}</Status></td>
                        <td>
                          {g.status === "Registered" && (
                            <button type="button" className="link cursor-pointer text-sm whitespace-nowrap" data-toast={`Reminder sent to ${g.name} on WhatsApp`}>Send reminder</button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </TableWrap>
            )}
          </Card>

          <Card title="Professions the chapter wants">
            <div className="flex flex-wrap gap-2">
              {myChapter.openCategories.map((c) => (
                <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)} className={`chip cursor-pointer ${category === c ? "bg-navy text-white" : "chip-info"}`}>{c}</button>
              ))}
            </div>
            <p className="mt-3 text-[13px] text-mute">Tap a profession to fill it into the invitation.</p>
          </Card>
        </div>

        <form onSubmit={invite} noValidate className="card flex flex-col gap-4 p-6">
          <div className="flex flex-col gap-1">
            <h2 className="text-lg font-bold">Invite a guest</h2>
            <p className="text-[13px] text-mute">They get the date, venue and map on WhatsApp.</p>
          </div>
          <label className="field" htmlFor="g-name">Guest name<input id="g-name" type="text" value={name} autoComplete="off" onChange={(e) => { setName(e.target.value); setError(""); }} /></label>
          <label className="field" htmlFor="g-phone">WhatsApp number<input id="g-phone" type="tel" placeholder="+91" value={phone} autoComplete="off" onChange={(e) => { setPhone(e.target.value); setError(""); }} /></label>
          <label className="field" htmlFor="g-biz">Business name (optional)<input id="g-biz" type="text" value={business} autoComplete="off" onChange={(e) => setBusiness(e.target.value)} /></label>
          <label className="field" htmlFor="g-cat">Profession
            <select id="g-cat" value={category} onChange={(e) => setCategory(e.target.value)}>{myChapter.openCategories.map((c) => <option key={c}>{c}</option>)}<option>Other</option></select>
          </label>
          <label className="field" htmlFor="g-date">Meeting
            <select id="g-date" value={date} onChange={(e) => setDate(e.target.value)}>{dates.map((d) => <option key={d} value={d}>Thursday, {d}</option>)}</select>
          </label>
          {error && <p className="rounded-lg bg-danger-bg px-3.5 py-2.5 text-[13px] font-medium text-danger" role="alert">{error}</p>}
          <button type="submit" className="btn btn-primary">Send invitation</button>
          <button type="button" className="btn btn-secondary" onClick={copyLink}>Copy my invite link</button>
        </form>
      </div>
    </>
  );
}
