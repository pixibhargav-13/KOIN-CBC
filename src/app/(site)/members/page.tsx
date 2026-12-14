import { BadgeCheck, Search, Share2 } from "lucide-react";
import type { Metadata } from "next";
import { Reveal } from "@/components/motion";
import { CtaBand } from "@/components/site-chrome";
import { PageHero } from "../parts";
import { MemberDirectory } from "./directory";

export const metadata: Metadata = { title: "Member directory" };

const notes = [
  { icon: BadgeCheck, title: "One per profession", text: "Each member holds the only seat for their profession in their chapter." },
  { icon: Search, title: "Search the way you think", text: "Type a name, a business or simply the kind of work you need done." },
  { icon: Share2, title: "A card you can share", text: "Every profile is a digital business card with services and an ideal referral." },
];

export default function MembersPage() {
  return (
    <>
      <PageHero
        eyebrow="Member directory" title="Find a business owner your chapter already trusts."
        image="/images/business-card.jpg" alt="Close-up of two people exchanging a business card"
      >
        <p>Every member here holds the only seat for their profession in their chapter. Search by name, business or profession.</p>
      </PageHero>

      <section className="border-b border-hairline">
        <ul className="wrap grid gap-x-10 gap-y-6 py-9 md:grid-cols-3">
          {notes.map((n, i) => (
            <li key={n.title}>
              <Reveal delay={i * 80} className="flex gap-3.5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-info-bg text-navy"><n.icon size={20} aria-hidden="true" /></span>
                <span className="flex flex-col gap-0.5">
                  <span className="text-[15px] font-semibold">{n.title}</span>
                  <span className="text-sm leading-relaxed text-ink-2">{n.text}</span>
                </span>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <div className="wrap flex flex-col gap-6 py-14 sm:py-20">
          <MemberDirectory />
          <p className="text-[13px] text-mute">Members listed here are sample profiles for this demo. The stock photo above does not show a KOIN member.</p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
