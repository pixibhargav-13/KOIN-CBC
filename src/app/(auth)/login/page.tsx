import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <>
      <div className="flex flex-col gap-2.5">
        <h1 className="text-[34px] leading-[1.1] font-bold tracking-[-1px] text-navy">Welcome back.</h1>
        <p className="text-[15px] leading-relaxed text-ink-2">Sign in to open your portal. Leaders and council staff land in their own console.</p>
      </div>
      <LoginForm />
      <p className="text-sm text-ink-2">
        New to KOIN? <Link href="/signup" className="link">Create an account</Link> or <Link href="/visit" className="link">visit a chapter first</Link>.
      </p>
    </>
  );
}
