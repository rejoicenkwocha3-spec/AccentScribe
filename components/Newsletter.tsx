"use client";
import { useState } from "react";

export function Newsletter() {
  const [state, setState] = useState<"idle" | "busy" | "ok" | string>("idle");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setState("busy");
    const email = new FormData(e.currentTarget).get("email");
    const r = await fetch("/api/newsletter", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email }) });
    const j = await r.json().catch(() => ({}));
    setState(r.ok ? "ok" : j.error ?? "Something went wrong.");
  }
  if (state === "ok") return <p className="mono text-sm">Thanks — you’re on the list.</p>;
  return (
    <form onSubmit={submit} className="flex flex-col gap-3 sm:flex-row" aria-label="Newsletter">
      <input name="email" type="email" required placeholder="Email address" aria-label="Email address" className="field sm:max-w-sm" />
      <button className="btn btn-dark" disabled={state === "busy"}>{state === "busy" ? "Sending…" : "Subscribe"}</button>
      {state !== "idle" && state !== "busy" && <p role="alert" className="text-sm text-clay self-center">{state}</p>}
    </form>
  );
}
