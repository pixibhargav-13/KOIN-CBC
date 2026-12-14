"use client";

import { ArrowLeft, ArrowRight, Check, CheckCircle2, CircleAlert, Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { toast } from "@/components/toaster";
import { memberIdOf, memberLink, Qr, slugOf } from "@/components/member-qr";
import { signUp } from "@/lib/auth";
import { categoryTree, chapters } from "@/lib/data";

const steps = ["About you", "Your business", "Your chapter"];

export function SignupForm() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const [show, setShow] = useState(false);
  const [f, setF] = useState({
    name: "", phone: "", email: "", password: "", business: "", category: "Chartered accountant", chapter: chapters[0].slug, agree: false,
  });
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => { setF({ ...f, [k]: e.target.value }); setError(""); };

  const chapter = chapters.find((c) => c.slug === f.chapter)!;
  const seatOpen = chapter.openCategories.includes(f.category);
  const strength = [f.password.length >= 8, /[A-Z]/.test(f.password) || /\d/.test(f.password), /[^A-Za-z0-9]/.test(f.password) || f.password.length >= 12].filter(Boolean).length;

  const next = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (step === 0) {
      if (f.name.trim().length < 3) return setError("Enter your full name.");
      if (f.phone.replace(/\D/g, "").length < 10) return setError("Enter a 10-digit mobile number.");
      if (!/^\S+@\S+\.\S+$/.test(f.email)) return setError("Enter a valid email address.");
      if (f.password.length < 8) return setError("Use at least 8 characters for your password.");
    }
    if (step === 1 && f.business.trim().length < 2) return setError("Enter your business name.");
    if (step < 2) return setStep(step + 1);
    if (!f.agree) return setError("Please accept the code of conduct to continue.");
    const r = signUp({ name: f.name.trim(), phone: f.phone, email: f.email.trim(), password: f.password, business: f.business.trim(), category: f.category, chapter: chapter.name });
    if (typeof r === "string") return setError(r);
    setDone(true);
    toast("Account created");
  };

  if (done) {
    return (
      <div className="card flex flex-col items-start gap-4 p-7 shadow-[0_18px_44px_rgba(11,42,91,0.08)]">
        <span className="flex size-12 items-center justify-center rounded-full bg-success-bg text-success"><CheckCircle2 size={26} aria-hidden="true" /></span>
        <h2 className="text-2xl font-bold">Welcome to KOIN, {f.name.split(" ")[0]}.</h2>
        <p className="text-sm leading-relaxed text-ink-2">
          Your account is ready and your request for the <strong>{f.category}</strong> seat in {chapter.name} has gone to the membership committee.
          {seatOpen ? " The seat is open, so expect a call within two days." : " That seat is taken today, so you are first on the waitlist."}
        </p>
        <div className="pop-in flex w-full items-center gap-4 rounded-xl border border-hairline bg-soft p-4">
          <Qr value={memberLink(slugOf(f.name))} size={116} label={`Your KOIN QR code, ${f.name}`} className="border border-hairline" />
          <div className="flex min-w-0 flex-col gap-1 text-sm">
            <span className="font-bold text-navy">Your KOIN QR code is ready</span>
            <span className="num text-[13px] font-semibold tracking-[0.08em]">{memberIdOf(slugOf(f.name), chapter.name)}</span>
            <span className="text-[13px] leading-snug text-ink-2">It checks you in at meetings from day one. Your printed card is handed to you at your induction.</span>
          </div>
        </div>
        <p className="rounded-lg bg-info-bg px-3.5 py-2.5 text-[13px] text-navy">In this demo your portal opens immediately. In the live product it opens once the committee approves you and your dues are paid.</p>
        <button type="button" className="btn btn-lg btn-primary" onClick={() => router.push("/portal")}>Open my portal <ArrowRight size={17} aria-hidden="true" /></button>
      </div>
    );
  }

  return (
    <form onSubmit={next} noValidate className="card flex flex-col gap-5 p-6 shadow-[0_18px_44px_rgba(11,42,91,0.08)] sm:p-7">
      <ol className="flex items-center gap-2" aria-label="Progress">
        {steps.map((s, i) => (
          <li key={s} className="flex flex-1 items-center gap-2" aria-current={i === step ? "step" : undefined}>
            <span className={`flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors ${i < step ? "bg-success text-white" : i === step ? "bg-navy text-white" : "bg-neutral-bg text-mute"}`}>
              {i < step ? <Check size={14} aria-hidden="true" /> : i + 1}
            </span>
            <span className={`hidden text-[13px] sm:block ${i === step ? "font-semibold text-ink" : "text-mute"}`}>{s}</span>
            {i < steps.length - 1 && <span className={`h-px flex-1 ${i < step ? "bg-success" : "bg-hairline"}`} />}
          </li>
        ))}
      </ol>

      {step === 0 && (
        <div className="flex flex-col gap-4">
          <label className="field" htmlFor="su-name">Full name<input id="su-name" type="text" autoComplete="name" value={f.name} onChange={set("name")} autoFocus /></label>
          <label className="field" htmlFor="su-phone">Mobile number (WhatsApp)<input id="su-phone" type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="10-digit number" value={f.phone} onChange={set("phone")} /></label>
          <label className="field" htmlFor="su-email">Email<input id="su-email" type="email" autoComplete="email" placeholder="you@business.com" value={f.email} onChange={set("email")} /></label>
          <label className="field" htmlFor="su-password">Create a password
            <div className="relative">
              <input id="su-password" type={show ? "text" : "password"} autoComplete="new-password" className="w-full pr-12" value={f.password} onChange={set("password")} />
              <button type="button" aria-label={show ? "Hide password" : "Show password"} onClick={() => setShow(!show)} className="absolute top-0 right-0 flex size-11 cursor-pointer items-center justify-center text-mute hover:text-ink">{show ? <EyeOff size={18} /> : <Eye size={18} />}</button>
            </div>
            <span className="flex items-center gap-2 font-normal text-mute">
              <span className="flex flex-1 gap-1" aria-hidden="true">{[0, 1, 2].map((i) => <span key={i} className={`h-1.5 flex-1 rounded-full transition-colors ${i < strength ? (strength === 3 ? "bg-success" : "bg-gold") : "bg-neutral-bg"}`} />)}</span>
              {["8 characters or more", "Fair", "Good", "Strong"][f.password ? Math.max(1, strength) : 0]}
            </span>
          </label>
        </div>
      )}

      {step === 1 && (
        <div className="flex flex-col gap-4">
          <label className="field" htmlFor="su-business">Business name<input id="su-business" type="text" autoComplete="organization" value={f.business} onChange={set("business")} autoFocus /></label>
          <label className="field" htmlFor="su-category">Your profession
            <select id="su-category" value={f.category} onChange={set("category")}>
              {categoryTree.map((g) => <optgroup key={g.group} label={g.group}>{g.items.map((c) => <option key={c}>{c}</option>)}</optgroup>)}
            </select>
          </label>
          <p className="text-[13px] leading-relaxed text-mute">Each chapter holds one seat per profession, so nobody in your chapter competes with you.</p>
        </div>
      )}

      {step === 2 && (
        <div className="flex flex-col gap-4">
          <fieldset className="flex flex-col gap-2.5">
            <legend className="mb-2 text-[13px] font-medium text-ink-2">Choose a chapter</legend>
            {chapters.map((c) => {
              const open = c.openCategories.includes(f.category);
              const picked = c.slug === f.chapter;
              return (
                <label key={c.slug} htmlFor={`su-ch-${c.slug}`} className={`flex cursor-pointer items-center gap-3 rounded-xl p-3.5 transition-colors ${picked ? "border-2 border-navy bg-info-bg/50" : "border border-hairline-input hover:border-navy"}`}>
                  <input id={`su-ch-${c.slug}`} type="radio" name="chapter" className="size-4" checked={picked} onChange={() => setF({ ...f, chapter: c.slug })} />
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="text-sm font-semibold">{c.name}</span>
                    <span className="text-[13px] text-mute">{c.day}s, {c.time}</span>
                  </span>
                  <span className={`chip ${open ? "chip-success" : "chip-warning"}`}>{open ? "Seat open" : "Waitlist"}</span>
                </label>
              );
            })}
          </fieldset>
          <p className={`flex items-start gap-2 rounded-lg px-3.5 py-2.5 text-[13px] ${seatOpen ? "bg-success-bg text-success" : "bg-warning-bg text-warning"}`} role="status">
            {seatOpen ? <CheckCircle2 size={16} className="mt-0.5 shrink-0" aria-hidden="true" /> : <CircleAlert size={16} className="mt-0.5 shrink-0" aria-hidden="true" />}
            {seatOpen ? `The ${f.category} seat in ${chapter.name} is open.` : `${chapter.name} already has a ${f.category.toLowerCase()}. You can join the waitlist or pick another chapter.`}
          </p>
          <label htmlFor="su-agree" className="flex items-start gap-2.5 text-sm leading-snug text-ink-2">
            <input id="su-agree" type="checkbox" className="mt-0.5 size-4" checked={f.agree} onChange={(e) => { setF({ ...f, agree: e.target.checked }); setError(""); }} />
            I agree to the KOIN code of conduct: attend weekly, give honest referrals, and follow up on every referral I receive.
          </label>
        </div>
      )}

      {error && <p role="alert" className="rounded-lg bg-danger-bg px-3.5 py-2.5 text-[13px] font-medium text-danger">{error}</p>}

      <div className="flex gap-2.5">
        {step > 0 && <button type="button" className="btn btn-lg btn-secondary" onClick={() => { setStep(step - 1); setError(""); }}><ArrowLeft size={17} aria-hidden="true" />Back</button>}
        <button type="submit" className="btn btn-lg btn-primary flex-1">{step < 2 ? "Continue" : "Create my account"}{step < 2 && <ArrowRight size={17} aria-hidden="true" />}</button>
      </div>
    </form>
  );
}
