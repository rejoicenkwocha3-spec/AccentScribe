"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { createClient } from "@/lib/supabase/client";

const safeNext = (n: string | null) => (n && n.startsWith("/") && !n.startsWith("//") ? n : "/dashboard");
const origin = () => (typeof window !== "undefined" ? window.location.origin : "");

function Shell({ title, sub, children, foot }: { title: string; sub?: string; children: React.ReactNode; foot?: React.ReactNode }) {
  return (<><h1 className="display h-lg">{title}</h1>{sub && <p className="mt-3 text-neutral-600">{sub}</p>}<div className="mt-8">{children}</div>{foot && <div className="mt-8 text-center text-sm text-neutral-600">{foot}</div>}</>);
}
const Err = ({ m }: { m: string | null }) => (m ? <p role="alert" className="rounded-xl bg-clay/10 px-4 py-3 text-sm text-clay">{m}</p> : null);

function LoginInner() {
  const router = useRouter(); const sp = useSearchParams();
  const [err, setErr] = useState<string | null>(sp.get("error")); const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr(null);
    const f = new FormData(e.currentTarget);
    const { error } = await createClient().auth.signInWithPassword({ email: String(f.get("email")), password: String(f.get("password")) });
    if (error) { setErr(error.message); setBusy(false); return; }
    router.push(safeNext(sp.get("next"))); router.refresh();
  }
  return (
    <Shell title="Sign in" sub="Welcome back to AccentScribe." foot={<>New here? <Link href="/signup" className="link-u font-medium text-ink">Get started</Link></>}>
      <form onSubmit={submit} className="grid gap-4">
        <input name="email" type="email" required placeholder="Email" aria-label="Email" autoComplete="email" className="field" />
        <input name="password" type="password" required placeholder="Password" aria-label="Password" autoComplete="current-password" className="field" />
        <Err m={err} />
        <button className="btn btn-quartz btn-block" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
        <Link href="/forgot-password" className="text-center text-sm link-u">Forgot your password?</Link>
      </form>
    </Shell>
  );
}
export const LoginForm = () => <Suspense><LoginInner /></Suspense>;

export function SignupForm() {
  const router = useRouter();
  const [err, setErr] = useState<string | null>(null); const [busy, setBusy] = useState(false); const [sent, setSent] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr(null);
    const f = new FormData(e.currentTarget);
    const password = String(f.get("password"));
    if (password.length < 8) { setErr("Password must be at least 8 characters."); setBusy(false); return; }
    const { data, error } = await createClient().auth.signUp({ email: String(f.get("email")), password, options: { data: { full_name: String(f.get("name")) }, emailRedirectTo: `${origin()}/auth/callback?next=/dashboard` } });
    if (error) { setErr(error.message); setBusy(false); return; }
    if (data.session) { router.push("/dashboard"); router.refresh(); } else { setSent(true); setBusy(false); }
  }
  if (sent) return <Shell title="Check your email" sub="We’ve sent a confirmation link. Click it to activate your account, then sign in."><Link href="/login" className="btn btn-dark btn-block">Go to sign in</Link></Shell>;
  return (
    <Shell title="Create your account" sub="10 free transcription minutes every month. No card required." foot={<>Already have an account? <Link href="/login" className="link-u font-medium text-ink">Sign in</Link></>}>
      <form onSubmit={submit} className="grid gap-4">
        <input name="name" required placeholder="Full name" aria-label="Full name" autoComplete="name" className="field" />
        <input name="email" type="email" required placeholder="Email" aria-label="Email" autoComplete="email" className="field" />
        <input name="password" type="password" required minLength={8} placeholder="Password (8+ characters)" aria-label="Password" autoComplete="new-password" className="field" />
        <Err m={err} />
        <button className="btn btn-quartz btn-block" disabled={busy}>{busy ? "Creating…" : "Get started"}</button>
        <p className="text-center text-xs text-neutral-500">By continuing you agree to our <Link href="/terms" className="link-u">Terms</Link> and <Link href="/privacy" className="link-u">Privacy Policy</Link>.</p>
      </form>
    </Shell>
  );
}

export function ForgotForm() {
  const [err, setErr] = useState<string | null>(null); const [busy, setBusy] = useState(false); const [sent, setSent] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr(null);
    const email = String(new FormData(e.currentTarget).get("email"));
    const { error } = await createClient().auth.resetPasswordForEmail(email, { redirectTo: `${origin()}/auth/callback?next=/reset-password` });
    if (error) setErr(error.message); else setSent(true); setBusy(false);
  }
  if (sent) return <Shell title="Check your email" sub="If an account exists for that address, a reset link is on its way."><Link href="/login" className="btn btn-dark btn-block">Back to sign in</Link></Shell>;
  return (
    <Shell title="Reset your password" sub="Enter your email and we’ll send you a reset link." foot={<Link href="/login" className="link-u">Back to sign in</Link>}>
      <form onSubmit={submit} className="grid gap-4"><input name="email" type="email" required placeholder="Email" aria-label="Email" className="field" /><Err m={err} /><button className="btn btn-quartz btn-block" disabled={busy}>{busy ? "Sending…" : "Send reset link"}</button></form>
    </Shell>
  );
}

export function ResetForm() {
  const router = useRouter();
  const [err, setErr] = useState<string | null>(null); const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr(null);
    const f = new FormData(e.currentTarget); const pw = String(f.get("password"));
    if (pw.length < 8) { setErr("Password must be at least 8 characters."); setBusy(false); return; }
    if (pw !== String(f.get("confirm"))) { setErr("Passwords don’t match."); setBusy(false); return; }
    const { error } = await createClient().auth.updateUser({ password: pw });
    if (error) { setErr(error.message); setBusy(false); return; }
    router.push("/dashboard"); router.refresh();
  }
  return (
    <Shell title="Choose a new password">
      <form onSubmit={submit} className="grid gap-4">
        <input name="password" type="password" required minLength={8} placeholder="New password" aria-label="New password" autoComplete="new-password" className="field" />
        <input name="confirm" type="password" required placeholder="Confirm password" aria-label="Confirm password" autoComplete="new-password" className="field" />
        <Err m={err} /><button className="btn btn-quartz btn-block" disabled={busy}>{busy ? "Saving…" : "Update password"}</button>
      </form>
    </Shell>
  );
}
