"use client";

import { CalendarCheck, Check, Contact, Download, Printer, RefreshCw, Ticket, UserRoundCheck } from "lucide-react";
import { useState } from "react";
import { cardPersonOf, memberIdOf, memberLink, MemberCardBack, MemberCardFront, Qr, slugOf, type CardPerson } from "@/components/member-qr";
import { Card, PageHeader } from "@/components/ui";
import { useSession } from "@/lib/auth";
import { me } from "@/lib/data";

const uses = [
  { icon: CalendarCheck, title: "Check in at the weekly meeting", text: "Show the code at the door. You are marked present in the chapter register in a second." },
  { icon: Contact, title: "Share your profile", text: "Anyone who scans it opens your KOIN profile and can save your contact." },
  { icon: Ticket, title: "Enter council events", text: "The same code is your pass for awards night, factory visits and inter-chapter meets." },
  { icon: UserRoundCheck, title: "Prove you are a member", text: "Other chapters can confirm your membership when you visit as a substitute." },
];

/** The member's own QR code and membership card, with where the printed card has got to. */
export function MyCard() {
  const user = useSession();
  const [side, setSide] = useState<"front" | "back">("front");
  const isNew = !!user?.isNew;
  const p: CardPerson = isNew && user
    ? { name: user.name, business: user.business, category: user.category, chapter: user.chapter, slug: slugOf(user.name), id: memberIdOf(slugOf(user.name), user.chapter) }
    : cardPersonOf(me);

  const steps = [
    { title: "QR code generated", text: "Created by KOIN the moment your membership was confirmed. It is yours for as long as you are a member.", done: true },
    { title: "Digital card active", text: "Use it from this page or save it to your phone. It works at the door from today.", done: true },
    { title: "Physical card printed", text: isNew ? "The council prints cards every Monday. Yours is in the next batch." : "Printed by the council with your name, seat and QR code.", done: !isNew },
    { title: "Handed over at your induction", text: isNew ? "Your president gives you the card at your first meeting as a member." : "Your president handed it to you at your induction.", done: !isNew },
  ];
  const current = steps.findIndex((s) => !s.done);

  return (
    <>
      <PageHeader title="My KOIN card" sub="Your personal QR code, made by KOIN when you joined. The printed card follows at your induction.">
        <button type="button" className="btn btn-secondary" data-toast="Card saved to your phone as an image"><Download size={16} aria-hidden="true" />Save to phone</button>
        <button type="button" className="btn btn-primary" data-action="print" data-toast="Choose Save as PDF or your printer"><Printer size={16} aria-hidden="true" />Print card</button>
      </PageHeader>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,420px)_1fr]">
        <div className="flex flex-col gap-5">
          <Card>
            <div className="flex flex-col gap-4">
              <div className="inline-flex gap-1 self-start rounded-full bg-[#e9edf3] p-1" role="tablist" aria-label="Card side">
                {(["front", "back"] as const).map((s) => (
                  <button key={s} type="button" role="tab" aria-selected={side === s} onClick={() => setSide(s)}
                    className={`min-h-10 cursor-pointer rounded-full px-5 text-sm capitalize ${side === s ? "bg-white font-semibold text-ink" : "font-medium text-ink-2"}`}>{s}</button>
                ))}
              </div>
              <div key={side} className="pop-in">
                {side === "front" ? <MemberCardFront p={p} /> : <MemberCardBack p={p} />}
              </div>
              <p className="text-[13px] text-mute">This is how your printed card looks. Size: 86 × 54 mm, the same as a bank card.</p>
            </div>
          </Card>

          <Card title="Your QR code">
            <div className="flex items-center gap-5">
              <Qr value={memberLink(p.slug)} size={168} label={`QR code for ${p.name}`} className="border border-hairline" />
              <div className="flex min-w-0 flex-col gap-2 text-sm">
                <span className="text-mute">Membership number</span>
                <span className="num text-lg font-bold tracking-[0.08em] text-navy">{p.id}</span>
                <span className="chip chip-success self-start"><Check size={13} aria-hidden="true" />Active</span>
                <span className="text-[13px] break-all text-mute">{memberLink(p.slug)}</span>
              </div>
            </div>
          </Card>
        </div>

        <div className="flex flex-col gap-5">
          <Card title="Where your card is">
            <ol className="flex flex-col">
              {steps.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <span className={`flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${s.done ? "bg-success text-white" : i === current ? "bg-gold-btn text-navy-deep" : "bg-neutral-bg text-mute"}`}>
                      {s.done ? <Check size={15} aria-hidden="true" /> : i + 1}
                    </span>
                    {i < steps.length - 1 && <span className={`w-px flex-1 ${s.done ? "bg-success" : "bg-hairline"}`} />}
                  </div>
                  <div className="flex flex-col gap-1 pb-6">
                    <span className="flex flex-wrap items-center gap-2 text-[15px] font-semibold">
                      {s.title}
                      {i === current && <span className="chip chip-gold">In progress</span>}
                    </span>
                    <span className="text-sm leading-relaxed text-ink-2">{s.text}</span>
                  </div>
                </li>
              ))}
            </ol>
          </Card>

          <Card title="What your QR code does">
            <ul className="grid gap-4 sm:grid-cols-2">
              {uses.map((u) => (
                <li key={u.title} className="flex gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-info-bg text-navy"><u.icon size={19} aria-hidden="true" /></span>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-sm font-semibold">{u.title}</span>
                    <span className="text-[13px] leading-relaxed text-ink-2">{u.text}</span>
                  </div>
                </li>
              ))}
            </ul>
          </Card>

          <div className="card flex flex-wrap items-center justify-between gap-3 p-5">
            <div className="flex flex-col gap-0.5">
              <span className="text-sm font-semibold">Lost or damaged your card?</span>
              <span className="text-[13px] text-ink-2">Your QR code stays the same. The council prints a replacement in the next batch.</span>
            </div>
            <button type="button" className="btn btn-secondary" data-toast="Replacement requested. Your chapter leader has been told."><RefreshCw size={16} aria-hidden="true" />Request a replacement</button>
          </div>
        </div>
      </div>
    </>
  );
}
