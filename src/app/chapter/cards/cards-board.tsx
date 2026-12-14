"use client";

import { Check, Printer, ScanLine } from "lucide-react";
import { useEffect, useState } from "react";
import { cardPersonOf, memberIdOf, memberLink, MemberCardBack, MemberCardFront, Qr } from "@/components/member-qr";
import { toast } from "@/components/toaster";
import { Avatar, Card, PageHeader, StatGrid, StatTile, TableWrap, TierChip } from "@/components/ui";
import { myChapter } from "@/lib/data";
import { chapterMembers, otherMembers } from "../_data";

type Status = "QR generated" | "Card printed" | "Handed over";
const tone: Record<Status, string> = { "QR generated": "chip-warning", "Card printed": "chip-info", "Handed over": "chip-success" };
// Sample starting point: two recent members are still waiting for their printed card.
const initial = (slug: string): Status => (slug === "pooja-soni" ? "QR generated" : slug === "harsh-gandhi" ? "Card printed" : "Handed over");

/** Leaders print each member's card, hand it over at induction, and scan it at the door. */
export function CardsBoard() {
  const [status, setStatus] = useState<Record<string, Status>>(() => Object.fromEntries(chapterMembers.map((m) => [m.slug, initial(m.slug)])));
  const [picked, setPicked] = useState(chapterMembers[0].slug);
  const [scan, setScan] = useState<"idle" | "scanning" | "done">("idle");
  const [checkedIn, setCheckedIn] = useState<string[]>([]);
  const member = chapterMembers.find((m) => m.slug === picked)!;

  useEffect(() => {
    if (scan !== "scanning") return;
    const t = setTimeout(() => {
      setScan("done");
      setCheckedIn((c) => (c.includes(picked) ? c : [...c, picked]));
      toast(`${member.name} checked in`);
    }, 1700);
    return () => clearTimeout(t);
  }, [scan, picked, member.name]);

  const count = (s: Status) => chapterMembers.filter((m) => status[m.slug] === s).length;
  const advance = (slug: string, name: string) => {
    const next: Status = status[slug] === "QR generated" ? "Card printed" : "Handed over";
    setStatus({ ...status, [slug]: next });
    toast(next === "Card printed" ? `Card for ${name} sent to print` : `Card handed to ${name}`);
  };

  return (
    <>
      <PageHeader title="Member cards" sub="KOIN makes a QR code for every member when they join. You print the card, hand it over at induction, and scan it at the door.">
        <button type="button" className="btn btn-primary" data-action="print" data-toast="Printing the cards that are waiting"><Printer size={16} aria-hidden="true" />Print waiting cards</button>
      </PageHeader>

      <StatGrid>
        <StatTile label="QR codes generated" value={`${myChapter.members} of ${myChapter.members}`} note="one per member, made on joining" tone="success" />
        <StatTile label="Waiting to print" value={String(count("QR generated"))} note="next batch: Monday" tone={count("QR generated") ? "warning" : "mute"} />
        <StatTile label="Printed, not handed over" value={String(count("Card printed"))} note="hand over at induction" />
        <StatTile label="Checked in by scan today" value={String(checkedIn.length)} note="from the scanner on this page" />
      </StatGrid>

      <div className="grid gap-6 xl:grid-cols-[1fr_minmax(0,400px)]">
        <Card title="Cards by member" pad={false}>
          <TableWrap>
            <table className="tbl">
              <thead><tr><th>Member</th><th>Membership number</th><th>QR</th><th>Card</th><th><span className="sr-only">Action</span></th></tr></thead>
              <tbody>
                {chapterMembers.map((m) => (
                  <tr key={m.slug} className={picked === m.slug ? "bg-info-bg/40" : undefined}>
                    <td>
                      <button type="button" onClick={() => { setPicked(m.slug); setScan("idle"); }} className="flex cursor-pointer items-center gap-3 text-left" aria-label={`Show card for ${m.name}`}>
                        <Avatar name={m.name} size={36} />
                        <span className="flex flex-col"><span className="font-semibold">{m.name}</span><span className="text-[13px] text-mute">{m.category}</span></span>
                      </button>
                    </td>
                    <td className="num text-[13px] font-semibold tracking-[0.06em]">{memberIdOf(m.slug)}</td>
                    <td><Qr value={memberLink(m.slug)} size={44} label={`QR code for ${m.name}`} className="border border-hairline" /></td>
                    <td><span className={`chip ${tone[status[m.slug]]}`}>{status[m.slug]}</span></td>
                    <td className="text-right">
                      {status[m.slug] === "Handed over"
                        ? <button type="button" className="link min-h-10" data-toast={`Reprint for ${m.name} added to the next batch`}>Reprint</button>
                        : <button type="button" className="btn btn-secondary min-h-10 px-4" onClick={() => advance(m.slug, m.name)}>{status[m.slug] === "QR generated" ? "Print card" : "Mark handed over"}</button>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </TableWrap>
          <p className="border-t border-hairline px-5 py-3 text-[13px] text-mute">Showing {chapterMembers.length} sample members. The other {otherMembers} already have their cards.</p>
        </Card>

        <div className="flex flex-col gap-5">
          <Card title={`${member.name}'s card`}>
            <div className="flex flex-col gap-3">
              <MemberCardFront p={cardPersonOf(member)} />
              <MemberCardBack p={cardPersonOf(member)} />
            </div>
          </Card>

          <Card title="Scan at the door">
            <div className="flex flex-col items-center gap-4">
              {/* A phone showing what the greeter sees when a member holds up their card. */}
              <div className="relative w-[230px] rounded-[34px] border-[7px] border-navy-deep bg-navy-deep p-1.5 shadow-[0_18px_40px_rgba(7,27,61,0.25)]">
                <div className="relative flex h-[330px] flex-col items-center justify-center gap-3 overflow-hidden rounded-[24px] bg-[#0d1830] text-white">
                  {scan === "done" ? (
                    <div className="pop-in flex flex-col items-center gap-2.5 px-4 text-center">
                      <span className="flex size-14 items-center justify-center rounded-full bg-success"><Check size={30} aria-hidden="true" /></span>
                      <span className="text-[17px] font-bold">{member.name}</span>
                      <span className="text-[12px] text-on-navy">{member.category}</span>
                      <TierChip score={member.score} />
                      <span className="mt-1 rounded-full bg-white/10 px-3 py-1 text-[12px] font-semibold">Present · 7:24 AM</span>
                      <span className="text-[11px] text-on-navy">Added to the chapter register</span>
                    </div>
                  ) : (
                    <>
                      <span className="text-[11px] tracking-[0.18em] text-on-navy uppercase">{scan === "scanning" ? "Reading code…" : "Point at a member card"}</span>
                      <div className="relative rounded-xl p-2.5">
                        {["top-0 left-0 border-t-[3px] border-l-[3px] rounded-tl-xl", "top-0 right-0 border-t-[3px] border-r-[3px] rounded-tr-xl", "bottom-0 left-0 border-b-[3px] border-l-[3px] rounded-bl-xl", "bottom-0 right-0 border-b-[3px] border-r-[3px] rounded-br-xl"].map((c) => (
                          <span key={c} className={`absolute size-6 border-gold-btn ${c}`} aria-hidden="true" />
                        ))}
                        <Qr value={memberLink(member.slug)} size={150} label={`QR code for ${member.name}`} className={scan === "idle" ? "opacity-90" : ""} />
                        {scan === "scanning" && <span className="scan-line absolute inset-x-2.5 h-0.5 rounded bg-gold-btn shadow-[0_0_14px_3px_rgba(233,197,102,0.75)]" aria-hidden="true" />}
                      </div>
                      <span className="num text-[11px] tracking-[0.1em] text-on-navy">{memberIdOf(member.slug)}</span>
                    </>
                  )}
                </div>
              </div>
              <button type="button" className="btn btn-primary" disabled={scan === "scanning"} onClick={() => setScan(scan === "done" ? "idle" : "scanning")}>
                <ScanLine size={17} aria-hidden="true" />{scan === "done" ? "Scan the next member" : scan === "scanning" ? "Scanning…" : `Scan ${member.name.split(" ")[0]}'s card`}
              </button>
              <p className="text-center text-[13px] text-mute" role="status">
                {checkedIn.length ? `${checkedIn.length} checked in by scan on this page. ` : ""}Pick a member in the table to scan their card. On meeting day this runs on the greeter&apos;s phone camera.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}
