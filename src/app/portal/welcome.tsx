"use client";

import { CheckCircle2, Circle } from "lucide-react";
import Link from "next/link";
import { useSession } from "@/lib/auth";

/** First name of whoever is signed in; falls back to the sample member while loading. */
export function FirstName({ fallback }: { fallback: string }) {
  const user = useSession();
  return <>{user ? user.name.split(" ")[0] : fallback}</>;
}

const checklist = [
  { label: "Create your account", href: "/portal/profile", done: true },
  { label: "Complete your profile and digital card", href: "/portal/profile", done: false },
  { label: "Book your first three one-to-ones", href: "/portal/one-to-ones", done: false },
  { label: "Give your first referral", href: "/portal/referrals", done: false },
  { label: "Finish the onboarding lessons", href: "/portal/learning", done: false },
];

/** Shown only to accounts created through sign-up, so new members know what to do first. */
export function NewMemberChecklist() {
  const user = useSession();
  if (!user?.isNew) return null;
  return (
    <section className="card flex flex-col gap-4 border-gold-soft bg-[#fffaf0] p-6">
      <div className="flex flex-col gap-1">
        <h2 className="text-lg font-bold">Your first 30 days, {user.name.split(" ")[0]}</h2>
        <p className="text-sm text-ink-2">You are seeing sample chapter activity below. Tick these off to start building your KOIN Score.</p>
      </div>
      <ul className="grid gap-2 md:grid-cols-2">
        {checklist.map((c) => (
          <li key={c.label}>
            <Link href={c.href} className="flex min-h-11 items-center gap-2.5 rounded-lg bg-white px-3.5 text-sm font-medium hover:text-navy-hover">
              {c.done ? <CheckCircle2 size={18} className="text-success" aria-hidden="true" /> : <Circle size={18} className="text-hairline-input" aria-hidden="true" />}
              <span className={c.done ? "text-mute line-through" : ""}>{c.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
