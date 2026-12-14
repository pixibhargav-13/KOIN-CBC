import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { HeaderShell } from "@/app/(site)/header-shell";
import { Logo } from "./ui";

const links = [
  { href: "/#how", label: "How it works" },
  { href: "/chapters", label: "Chapters" },
  { href: "/members", label: "Member directory" },
  { href: "/events", label: "Events" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  return <HeaderShell links={links} />;
}

const footerColumns = [
  {
    title: "Explore",
    links: [
      { href: "/#how", label: "How it works" },
      { href: "/chapters", label: "Find a chapter" },
      { href: "/events", label: "Events calendar" },
      { href: "/about", label: "About KOIN" },
      { href: "/#faq", label: "Questions and answers" },
    ],
  },
  {
    title: "Join",
    links: [
      { href: "/visit", label: "Visit a chapter as a guest" },
      { href: "/apply", label: "Apply for a seat" },
      { href: "/signup", label: "Create an account" },
    ],
  },
  {
    title: "Members",
    links: [
      { href: "/login", label: "Sign in to the portal" },
      { href: "/members", label: "Member directory" },
      { href: "/#score", label: "KOIN Score" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-navy-deep text-sm text-on-navy">
      <div className="wrap grid gap-x-10 gap-y-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1.2fr] lg:py-16">
        <div className="flex flex-col gap-4 sm:col-span-2 lg:col-span-1">
          <Link href="/" aria-label="KOIN home" className="self-start"><Logo onNavy size={26} /></Link>
          <span className="font-semibold text-white">Culture &amp; Business Council</span>
          <p className="max-w-[320px] leading-relaxed">
            A council of business owners who meet every week, hold one seat per profession, and send each other work they would stake their name on. Open to every business owner.
          </p>
        </div>

        {footerColumns.map((col) => (
          <nav key={col.title} aria-label={col.title} className="flex flex-col gap-2">
            <h2 className="pb-1 font-[family-name:var(--font-sans)] text-xs font-semibold tracking-[1.4px] text-white uppercase">{col.title}</h2>
            {col.links.map((l) => (
              <Link key={l.href} href={l.href} className="inline-flex min-h-9 items-center text-on-navy transition-colors hover:text-white">{l.label}</Link>
            ))}
          </nav>
        ))}

        <div className="flex flex-col gap-3">
          <h2 className="pb-1 font-[family-name:var(--font-sans)] text-xs font-semibold tracking-[1.4px] text-white uppercase">Contact</h2>
          <span className="flex items-start gap-2.5"><MapPin size={16} className="mt-0.5 shrink-0" aria-hidden="true" />[ADDRESS]</span>
          <span className="flex items-center gap-2.5"><Phone size={16} className="shrink-0" aria-hidden="true" />[PHONE]</span>
          <span className="flex items-center gap-2.5"><Mail size={16} className="shrink-0" aria-hidden="true" />[EMAIL]</span>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-5 text-[13px]">
          <span>© [YEAR] KOIN Culture &amp; Business Council</span>
          <span>Photos are stock images for this demo. Names and figures shown are sample data.</span>
        </div>
      </div>
    </footer>
  );
}

/** Navy call-to-action band reused at the bottom of public pages. */
export function CtaBand({ title = "Your profession may have one seat left.", text = "Come as a guest this week. If the chapter is right for you, apply the same day." }: { title?: string; text?: string }) {
  return (
    <section className="relative overflow-hidden bg-navy">
      <div aria-hidden="true" className="absolute -top-28 -right-20 size-[380px] rounded-full border-[52px] border-white/[0.04]" />
      <div className="wrap relative flex flex-wrap items-center justify-between gap-8 py-20">
        <div className="flex max-w-[640px] flex-col gap-3.5">
          <h2 className="text-[34px] leading-[1.12] font-bold tracking-[-1px] text-white sm:text-[40px]">{title}</h2>
          <p className="text-[17px] leading-relaxed text-[#c9d5e8]">{text}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link href="/visit" className="btn btn-lg btn-gold">Visit a chapter <ArrowRight size={18} aria-hidden="true" /></Link>
          <Link href="/apply" className="btn btn-lg btn-ghost-navy">Apply for a seat</Link>
        </div>
      </div>
    </section>
  );
}
