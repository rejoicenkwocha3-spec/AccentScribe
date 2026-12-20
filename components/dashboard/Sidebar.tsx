"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Logo } from "../Logo";
import { createClient } from "@/lib/supabase/client";

const ITEMS = [
  { href: "/dashboard", label: "Overview", icon: "M3 12l9-8 9 8M5 10v10h5v-6h4v6h5V10" },
  { href: "/dashboard/transcribe", label: "Transcribe", icon: "M12 3v12m0 0l-4-4m4 4l4-4M4 19h16" },
  { href: "/dashboard/transcripts", label: "Transcripts", icon: "M6 3h9l4 4v14H6zM9 12h7M9 16h7" },
  { href: "/dashboard/tts", label: "Text-to-speech", icon: "M4 9v6h4l5 4V5L8 9zM17 8a5 5 0 010 8" },
  { href: "/dashboard/billing", label: "Billing", icon: "M3 7h18v10H3zM3 11h18" },
  { href: "/dashboard/settings", label: "Settings", icon: "M12 15a3 3 0 100-6 3 3 0 000 6zM19 12l2-1-2-4-2 .5-1.5-1L15 4h-4l-.5 2.5-1.5 1L7 7l-2 4 2 1v1l-2 1 2 4 2-.5 1.5 1L11 20h4l.5-2.5 1.5-1 2 .5 2-4-2-1z" },
];

export function Sidebar({ name, email, plan }: { name: string; email: string; plan: string }) {
  const path = usePathname(); const router = useRouter(); const [open, setOpen] = useState(false);
  const active = (h: string) => (h === "/dashboard" ? path === h : path.startsWith(h));
  async function out() { await createClient().auth.signOut(); router.push("/"); router.refresh(); }
  const nav = (
    <nav className="flex flex-1 flex-col gap-1" aria-label="Dashboard">
      {ITEMS.map((i) => (
        <Link key={i.href} href={i.href} onClick={() => setOpen(false)} aria-current={active(i.href) ? "page" : undefined}
          className={`flex items-center gap-3 rounded-full px-4 py-3 text-[0.95rem] font-medium transition ${active(i.href) ? "bg-vinyl text-white" : "hover:bg-black/5"}`}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={i.icon} /></svg>{i.label}
        </Link>
      ))}
    </nav>
  );
  const user = (
    <div className="border-t border-black/10 pt-4">
      <p className="truncate text-sm font-medium">{name || email}</p><p className="truncate text-xs text-neutral-500">{email}</p>
      <p className="mono mt-2 inline-block rounded-full bg-quartz/25 px-3 py-1 text-[0.65rem]">{plan} plan</p>
      <button onClick={out} className="btn btn-light btn-sm btn-block mt-4">Sign out</button>
    </div>
  );
  return (
    <>
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col gap-6 border-r border-black/10 bg-limestone p-5 lg:flex">
        <Logo />{nav}{user}
      </aside>
      <div className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-black/10 bg-limestone px-4 lg:hidden">
        <Logo />
        <button aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)} className="grid h-11 w-11 place-items-center rounded-full bg-black/5">
          <svg width="18" height="18" viewBox="0 0 18 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">{open ? <path d="M3 3l12 12M15 3L3 15" /> : <path d="M2 5h14M2 9h14M2 13h14" />}</svg></button>
      </div>
      {open && <div className="fixed inset-x-0 top-16 bottom-0 z-40 flex flex-col gap-6 overflow-y-auto bg-limestone p-5 lg:hidden">{nav}{user}</div>}
    </>
  );
}
