"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";
import { NAV } from "@/lib/site";
import { createClient } from "@/lib/supabase/client";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const [authed, setAuthed] = useState(false);
  const [acc, setAcc] = useState<string | null>(null);
  const path = usePathname();

  useEffect(() => { const f = () => setScrolled(window.scrollY > 24); f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  useEffect(() => { setOpen(false); setMenu(null); }, [path]);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);
  useEffect(() => { createClient().auth.getUser().then(({ data }) => setAuthed(!!data.user)).catch(() => {}); }, []);

  const light = scrolled || open || menu !== null;
  const cta = authed ? { href: "/dashboard", label: "Dashboard" } : { href: "/signup", label: "Get started" };

  return (
    <header className="sticky top-0 z-50 -mb-20 h-20" onMouseLeave={() => setMenu(null)}>
      <div className={`absolute inset-0 transition-colors duration-200 ${light ? "bg-limestone border-b border-black/10" : "bg-transparent"}`} />
      <div className="wrap relative flex h-20 items-center justify-between">
        <Logo dark={!light} />

        <nav className="hidden nav:flex items-center gap-1" aria-label="Main">
          {NAV.map((m) => m.groups ? (
            <button key={m.label} onMouseEnter={() => setMenu(m.label)} onClick={() => setMenu(menu === m.label ? null : m.label)} aria-expanded={menu === m.label}
              className={`px-4 py-2 rounded-full text-[0.95rem] font-medium transition-colors ${light ? "text-ink hover:bg-black/5" : "text-white hover:bg-white/15"} ${menu === m.label ? (light ? "bg-black/5" : "bg-white/15") : ""}`}>{m.label}</button>
          ) : (
            <Link key={m.label} href={m.href!} onMouseEnter={() => setMenu(null)} className={`px-4 py-2 rounded-full text-[0.95rem] font-medium transition-colors ${light ? "text-ink hover:bg-black/5" : "text-white hover:bg-white/15"}`}>{m.label}</Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          {!authed && <Link href="/login" className={`hidden nav:inline-flex mono text-[0.8rem] px-3 py-2 rounded-full ${light ? "text-ink hover:bg-black/5" : "text-white hover:bg-white/15"}`}>Sign in</Link>}
          <Link href={cta.href} className="btn btn-quartz btn-sm !px-4 sm:!px-5">{cta.label}</Link>
          <button aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}
            className={`nav:hidden grid h-10 w-10 shrink-0 place-items-center rounded-full border ${light ? "bg-black/5 border-black/10 text-ink" : "bg-white/10 border-white/30 text-white"}`}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">{open ? <path d="M3 3l12 12M15 3L3 15" /> : <path d="M2 5h14M2 9h14M2 13h14" />}</svg>
          </button>
        </div>
      </div>

      {/* Desktop dropdown panel */}
      {NAV.map((m) => m.groups && menu === m.label && (
        <div key={m.label} className="hidden nav:block absolute inset-x-0 top-20 bg-limestone border-b border-black/10 shadow-[0_30px_60px_-30px_rgba(0,0,0,.25)]">
          <div className="wrap grid grid-cols-12 gap-8 py-10">
            <div className="col-span-8 grid grid-cols-2 gap-8">
              {m.groups.map((g) => (
                <div key={g.title}>
                  <p className="eyebrow mb-4">{g.title}</p>
                  <ul className="space-y-1">
                    {g.links.map((l) => (
                      <li key={l.href + l.label}><Link href={l.href} className="group flex items-center gap-2 py-1.5 text-[1.15rem] font-medium hover:text-led">
                        {l.label}{l.note && <span className="mono rounded-full bg-quartz/20 px-2 py-0.5 text-[0.62rem] text-vinyl">{l.note}</span>}
                        <span className="opacity-0 -translate-x-1 transition group-hover:opacity-100 group-hover:translate-x-0">→</span></Link></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            {m.featured && (
              <Link href={m.featured.href} className="col-span-4 group relative overflow-hidden rounded-3xl hero-plum grain p-6 text-white min-h-44 flex flex-col justify-end">
                <p className="mono text-[0.7rem] opacity-80 relative z-10">{m.featured.eyebrow}</p>
                <p className="display text-[1.7rem] mt-2 relative z-10 group-hover:underline underline-offset-4">{m.featured.title}</p>
              </Link>
            )}
          </div>
        </div>
      ))}

      {/* Mobile / tablet menu */}
      {open && (
        <div className="nav:hidden fixed inset-x-0 top-20 bottom-0 overflow-y-auto bg-limestone px-5 pb-16 pt-4">
          {NAV.map((m) => m.groups ? (
            <div key={m.label} className="border-b border-black/10">
              <button onClick={() => setAcc(acc === m.label ? null : m.label)} aria-expanded={acc === m.label} className="flex w-full items-center justify-between py-5 display text-[2rem]">
                {m.label}<span className={`transition ${acc === m.label ? "rotate-45" : ""}`}>+</span></button>
              {acc === m.label && m.groups.map((g) => (
                <div key={g.title} className="pb-4">
                  <p className="eyebrow mb-2">{g.title}</p>
                  {g.links.map((l) => <Link key={l.href + l.label} href={l.href} className="block py-2 text-lg font-medium">{l.label}</Link>)}
                </div>
              ))}
            </div>
          ) : (
            <Link key={m.label} href={m.href!} className="block border-b border-black/10 py-5 display text-[2rem]">{m.label}</Link>
          ))}
          <div className="mt-8 grid gap-3">
            <Link href={cta.href} className="btn btn-quartz btn-block">{cta.label}</Link>
            {!authed && <Link href="/login" className="btn btn-light btn-block">Sign in</Link>}
          </div>
        </div>
      )}
    </header>
  );
}
