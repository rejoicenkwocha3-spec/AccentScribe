"use client";
import { useState } from "react";

const TYPES = ["Product question", "Pricing & plans", "Partnership", "Startup program", "Support", "Something else"];

export function ContactForm({ defaultType, heading = "Talk to the team" }: { defaultType?: string; heading?: string }) {
  const [state, setState] = useState<"idle" | "busy" | "ok" | string>("idle");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setState("busy");
    const body = Object.fromEntries(new FormData(e.currentTarget));
    const r = await fetch("/api/contact", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    setState(r.ok ? "ok" : j.error ?? "Something went wrong.");
  }
  return (
    <div className="mx-auto w-full max-w-4xl rounded-[2rem] bg-white p-6 text-ink shadow-xl md:p-10">
      <h3 className="display h-md">{heading}</h3>
      {state === "ok" ? (
        <p className="mt-8 rounded-2xl bg-phosphor/20 p-6 text-lg" role="status">Thank you — your message is in. We’ll reply by email.</p>
      ) : (
        <form onSubmit={submit} className="mt-8 grid gap-4 md:grid-cols-2">
          <input name="first_name" required placeholder="First name*" aria-label="First name" className="field" autoComplete="given-name" />
          <input name="last_name" required placeholder="Last name*" aria-label="Last name" className="field" autoComplete="family-name" />
          <input name="email" type="email" required placeholder="Email*" aria-label="Email" className="field" autoComplete="email" />
          <input name="phone" placeholder="Phone number" aria-label="Phone number" className="field" autoComplete="tel" />
          <input name="job_title" required placeholder="Job title*" aria-label="Job title" className="field" />
          <input name="company" required placeholder="Company name*" aria-label="Company name" className="field" />
          <select name="request_type" required defaultValue={defaultType ?? ""} aria-label="Request type" className="field md:col-span-2">
            <option value="" disabled>What type of request can we help with?*</option>
            {TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
          <textarea name="message" rows={4} maxLength={3000} placeholder="How can we help?" aria-label="Message" className="field md:col-span-2" />
          <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
          <p className="text-sm text-neutral-600 md:col-span-2">By continuing, you agree to AccentScribe’s <a href="/privacy" className="link-u">Privacy Policy</a> and consent to receive communications from us.</p>
          {state !== "idle" && state !== "busy" && <p role="alert" className="text-clay md:col-span-2">{state}</p>}
          <button className="btn btn-quartz btn-block md:col-span-2" disabled={state === "busy"}>{state === "busy" ? "Sending…" : "Send message"}</button>
        </form>
      )}
    </div>
  );
}
