import { Lock, PhoneCall, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/motion";
import { PageHero } from "../parts";
import { ApplyForm } from "./apply-form";

export const metadata: Metadata = { title: "Apply for a seat" };

const steps = [
  { title: "Apply", text: "Five minutes: your business, your profession and two business references." },
  { title: "Seat check", text: "The membership committee confirms your profession's seat is open and nothing overlaps." },
  { title: "Interview and references", text: "A short conversation with the committee, and a call to each of your references." },
  { title: "Fees", text: "Once approved you pay the joining fee of [JOINING FEE] and the annual fee of [ANNUAL FEE]." },
  { title: "Induction", text: "You are welcomed at a weekly meeting and given your member portal login." },
];

const reassure = [
  { icon: ShieldCheck, text: "Nothing is charged when you apply. Fees are due only after the committee approves your seat." },
  { icon: PhoneCall, text: "Your references are called by a committee member, never by a call centre." },
  { icon: Lock, text: "Your details are seen only by the chapter's membership committee and the council office." },
];

export default function ApplyPage() {
  return (
    <>
      <PageHero
        eyebrow="Membership application" title="Apply for your profession's seat."
        image="/images/owner-woman.jpg" alt="A woman business owner smiling at her desk"
      >
        <p>
          KOIN is open to every business owner. The form takes about five minutes and asks only about your business. Not visited yet?{" "}
          <Link href="/visit" className="link">Book a free guest visit first</Link>.
        </p>
      </PageHero>
      <section>
        <div className="wrap grid items-start gap-10 py-14 sm:py-20 lg:grid-cols-[minmax(0,1fr)_360px]">
          <ApplyForm />

          <Reveal from="right">
            <aside className="flex flex-col gap-5" aria-label="How joining works">
              <div className="card flex flex-col gap-5 p-6">
                <h2 className="text-[20px] font-bold text-navy">From application to your seat</h2>
                <ol className="flex flex-col">
                  {steps.map((s, i) => (
                    <li key={s.title} className="grid grid-cols-[32px_minmax(0,1fr)] gap-x-3.5">
                      <span className="flex flex-col items-center" aria-hidden="true">
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-info-bg text-sm font-semibold text-navy">{i + 1}</span>
                        {i < steps.length - 1 && <span className="w-px flex-1 bg-hairline-input" />}
                      </span>
                      <div className="flex flex-col gap-1 pb-5">
                        <h3 className="pt-1 font-[family-name:var(--font-sans)] text-[15px] font-semibold">{s.title}</h3>
                        <p className="text-sm leading-relaxed text-ink-2">{s.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
              <ul className="flex flex-col gap-4 rounded-[14px] bg-soft p-6">
                {reassure.map((r) => (
                  <li key={r.text} className="flex gap-3 text-sm leading-relaxed text-ink-2">
                    <r.icon size={18} className="mt-0.5 shrink-0 text-navy" aria-hidden="true" />
                    {r.text}
                  </li>
                ))}
              </ul>
              <p className="text-xs text-mute">The stock photo above is for illustration and does not show a KOIN member.</p>
            </aside>
          </Reveal>
        </div>
      </section>
    </>
  );
}
