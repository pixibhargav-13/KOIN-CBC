import type { Metadata } from "next";
import Link from "next/link";
import { SignupForm } from "./signup-form";

export const metadata: Metadata = { title: "Create an account" };

export default function SignupPage() {
  return (
    <>
      <div className="flex flex-col gap-2.5">
        <h1 className="text-[34px] leading-[1.1] font-bold tracking-[-1px] text-navy">Create your KOIN account.</h1>
        <p className="text-[15px] leading-relaxed text-ink-2">Three short steps. You will see straight away whether your profession still has a seat.</p>
      </div>
      <SignupForm />
      <p className="text-sm text-ink-2">Already a member? <Link href="/login" className="link">Sign in</Link></p>
    </>
  );
}
