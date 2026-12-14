import { CalendarCheck, HandCoins, Send } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/ui";

const points = [
  { icon: Send, title: "Give a referral in under a minute", text: "The member hears about it on WhatsApp before the meeting ends." },
  { icon: HandCoins, title: "See what every referral was worth", text: "Closed business is recorded in rupees, against the person who sent it." },
  { icon: CalendarCheck, title: "Check in with a QR code", text: "Attendance, guests and substitutes are captured without a paper register." },
];

/** Split-screen layout for sign in and sign up: brand panel on the left, form on the right. */
export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      <aside className="relative hidden w-[46%] max-w-[640px] flex-col justify-between overflow-hidden bg-navy p-12 text-white lg:flex">
        <div aria-hidden="true" className="absolute -top-24 -right-24 size-[420px] rounded-full border-[56px] border-white/[0.04]" />
        <div aria-hidden="true" className="absolute -bottom-40 -left-28 size-[520px] rounded-full border-[70px] border-gold-btn/[0.07]" />
        <Link href="/" aria-label="KOIN website" className="relative"><Logo onNavy size={30} /></Link>
        <div className="relative flex flex-col gap-10">
          <h2 className="max-w-[440px] text-[40px] leading-[1.08] font-bold tracking-[-1.2px]">Your chapter, your referrals, your week. In one place.</h2>
          <ul className="flex flex-col gap-6">
            {points.map((p, i) => (
              <li key={p.title} className="page-in flex gap-4" style={{ animationDelay: `${i * 120}ms` }}>
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-gold-btn"><p.icon size={20} aria-hidden="true" /></span>
                <span className="flex flex-col gap-1">
                  <span className="text-[15px] font-semibold">{p.title}</span>
                  <span className="text-sm leading-relaxed text-[#c9d5e8]">{p.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <p className="relative text-sm text-on-navy">Culture &amp; Business Council</p>
      </aside>

      <main className="flex flex-1 flex-col bg-soft">
        <div className="flex items-center justify-between px-6 py-5 lg:justify-end">
          <Link href="/" aria-label="KOIN website" className="lg:hidden"><Logo size={26} /></Link>
          <Link href="/" className="link text-sm">Back to website</Link>
        </div>
        <div className="flex flex-1 items-center justify-center px-5 pb-12">
          <div className="page-in flex w-full max-w-[460px] flex-col gap-6">{children}</div>
        </div>
      </main>
    </div>
  );
}
