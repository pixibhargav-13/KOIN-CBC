"use client";

import { ArrowRight, Eye, EyeOff, IdCard, Mail, ShieldCheck, Smartphone, UsersRound } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { toast } from "@/components/toaster";
import { canAccess, demoUsers, findByPhone, homeFor, roleLabel, signIn, signInWithPassword, useSession, type DemoUser } from "@/lib/auth";

const DEMO_OTP = "123456";
const roleIcon = { member: IdCard, leader: UsersRound, admin: ShieldCheck };
const roleBlurb = {
  member: "Referrals, one-to-ones, score, dues",
  leader: "Meeting runner, register, applications",
  admin: "All chapters, rules, fees, analytics",
};

export function LoginForm() {
  const router = useRouter();
  const session = useSession();
  const [tab, setTab] = useState<"otp" | "email">("otp");
  const [phone, setPhone] = useState("");
  const [sent, setSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // Send the user where they were going, or to the console that fits their role.
  const enter = (u: DemoUser) => {
    setBusy(true);
    signIn(u);
    const next = new URLSearchParams(window.location.search).get("next");
    toast(`Signed in as ${u.name}`);
    const area = (["/portal", "/chapter", "/admin"] as const).find((a) => next?.startsWith(a));
    router.push(next && area && canAccess(u.role, area) ? next : homeFor(u.role));
  };

  const sendOtp = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (phone.replace(/\D/g, "").length < 10) return setError("Enter your 10-digit mobile number.");
    if (!findByPhone(phone)) return setError("No member uses that number. Check it, or create an account.");
    setSent(true);
    toast("Code sent on WhatsApp and SMS");
  };

  const verify = (e: FormEvent) => {
    e.preventDefault();
    if (otp !== DEMO_OTP) return setError("That code is not right. In this demo the code is 123456.");
    const u = findByPhone(phone);
    if (u) enter(u);
  };

  const withPassword = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    const r = signInWithPassword(email, password);
    if (typeof r === "string") return setError(r);
    enter(r);
  };

  return (
    <div className="flex flex-col gap-5">
      {session && !busy && (
        <div className="card flex items-center justify-between gap-3 p-4">
          <span className="text-sm">You are signed in as <strong>{session.name}</strong>.</span>
          <button type="button" className="btn btn-primary min-h-10 px-4" onClick={() => router.push(homeFor(session.role))}>Continue <ArrowRight size={16} aria-hidden="true" /></button>
        </div>
      )}

      <div className="card flex flex-col gap-5 p-6 shadow-[0_18px_44px_rgba(11,42,91,0.08)] sm:p-7">
        <div className="grid grid-cols-2 gap-1 rounded-full bg-neutral-bg p-1" role="tablist" aria-label="How to sign in">
          {([["otp", "Mobile OTP", Smartphone], ["email", "Email & password", Mail]] as const).map(([id, label, Icon]) => (
            <button key={id} type="button" role="tab" aria-selected={tab === id} onClick={() => { setTab(id); setError(""); }}
              className={`flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-full text-sm transition-colors ${tab === id ? "bg-white font-semibold text-navy shadow-sm" : "font-medium text-ink-2"}`}>
              <Icon size={16} aria-hidden="true" />{label}
            </button>
          ))}
        </div>

        {tab === "otp" && !sent && (
          <form onSubmit={sendOtp} className="flex flex-col gap-4">
            <label className="field" htmlFor="login-phone">Mobile number
              <div className="flex gap-2">
                <span className="flex min-h-11 items-center rounded-lg border border-hairline-input bg-soft px-3 text-sm text-ink-2">+91</span>
                <input id="login-phone" type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="98000 00001" className="flex-1" value={phone} onChange={(e) => { setPhone(e.target.value); setError(""); }} />
              </div>
            </label>
            <button type="submit" className="btn btn-lg btn-primary">Send code</button>
          </form>
        )}

        {tab === "otp" && sent && (
          <form onSubmit={verify} className="flex flex-col gap-4">
            <p className="text-sm text-ink-2" role="status">We sent a 6-digit code to +91 {phone}. <button type="button" className="link" onClick={() => { setSent(false); setOtp(""); setError(""); }}>Change number</button></p>
            <label className="field" htmlFor="login-otp">6-digit code
              <input id="login-otp" type="text" inputMode="numeric" autoComplete="one-time-code" maxLength={6} placeholder="••••••" autoFocus
                className="text-center text-xl font-semibold tracking-[0.5em] tabular-nums" value={otp} onChange={(e) => { setOtp(e.target.value.replace(/\D/g, "")); setError(""); }} />
            </label>
            <button type="submit" className="btn btn-lg btn-primary" disabled={busy}>Verify and sign in</button>
            <p className="text-[13px] text-mute">Demo code: <button type="button" className="link" onClick={() => setOtp(DEMO_OTP)}>123456</button> · <button type="button" className="link" data-toast="Code sent again">Send again</button></p>
          </form>
        )}

        {tab === "email" && (
          <form onSubmit={withPassword} className="flex flex-col gap-4">
            <label className="field" htmlFor="login-email">Email
              <input id="login-email" type="email" autoComplete="username" placeholder="you@business.com" required value={email} onChange={(e) => { setEmail(e.target.value); setError(""); }} />
            </label>
            <label className="field" htmlFor="login-password">Password
              <div className="relative">
                <input id="login-password" type={show ? "text" : "password"} autoComplete="current-password" required className="w-full pr-12" value={password} onChange={(e) => { setPassword(e.target.value); setError(""); }} />
                <button type="button" aria-label={show ? "Hide password" : "Show password"} onClick={() => setShow(!show)} className="absolute top-0 right-0 flex size-11 cursor-pointer items-center justify-center text-mute hover:text-ink">
                  {show ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </label>
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="login-remember" className="flex items-center gap-2 text-ink-2"><input id="login-remember" type="checkbox" defaultChecked className="size-4" />Keep me signed in</label>
              <button type="button" className="link" data-toast="Reset link sent to your email">Forgot password?</button>
            </div>
            <button type="submit" className="btn btn-lg btn-primary" disabled={busy}>Sign in</button>
          </form>
        )}

        {error && <p role="alert" className="rounded-lg bg-danger-bg px-3.5 py-2.5 text-[13px] font-medium text-danger">{error}</p>}
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-3 text-xs font-semibold tracking-[1.2px] text-mute uppercase">
          <span className="h-px flex-1 bg-hairline" />Try a demo account<span className="h-px flex-1 bg-hairline" />
        </div>
        <div className="grid gap-2.5">
          {demoUsers.map((u) => {
            const Icon = roleIcon[u.role];
            return (
              <button key={u.email} type="button" onClick={() => enter(u)} disabled={busy}
                className="card card-hover group flex cursor-pointer items-center gap-3.5 p-3.5 text-left">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-navy text-white"><Icon size={20} aria-hidden="true" /></span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="text-sm font-semibold">{roleLabel[u.role]} <span className="font-normal text-mute">· {u.name}</span></span>
                  <span className="truncate text-[13px] text-mute">{roleBlurb[u.role]}</span>
                </span>
                <ArrowRight size={18} className="shrink-0 text-mute transition-transform group-hover:translate-x-1 group-hover:text-navy" aria-hidden="true" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
