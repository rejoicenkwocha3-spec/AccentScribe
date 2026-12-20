import Link from "next/link";
import type { ReactNode } from "react";

export function Wave({ bars = 28, className = "" }: { bars?: number; className?: string }) {
  const h = [.4, .7, .5, 1, .6, .85, .35, .9, .55, .75];
  return (
    <div className={`wave ${className}`} aria-hidden>
      {Array.from({ length: bars }).map((_, i) => <i key={i} style={{ animationDelay: `${(i % 9) * 0.13}s`, height: `${h[i % h.length] * 100}%` }} />)}
    </div>
  );
}

export function GetStarted({ dark = false, size = "" }: { dark?: boolean; size?: string }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Link href="/signup" className={`btn btn-quartz ${size}`}>Get started</Link>
      <Link href="/login" className={`btn ${dark ? "btn-ghost" : "btn-light"} ${size}`}>Sign in</Link>
    </div>
  );
}

export type HeroTone = "plum" | "orange" | "purple" | "umber" | "ink" | "glass";

export function PageHero({ title, sub, tone = "plum", eyebrow, children, cta = true, align = "center" }: { title: ReactNode; sub?: ReactNode; tone?: HeroTone; eyebrow?: string; children?: ReactNode; cta?: boolean; align?: "center" | "left" }) {
  return (
    <section className={`hero-${tone} grain halftone relative overflow-hidden text-white`}>
      <div className={`wrap relative z-10 pb-20 pt-40 md:pt-48 ${align === "center" ? "text-center" : ""}`}>
        {eyebrow && <p className="mono text-[0.8rem] opacity-80 mb-5">{eyebrow}</p>}
        <h1 className={`display h-xl ${align === "center" ? "mx-auto max-w-5xl" : "max-w-4xl"}`}>{title}</h1>
        {sub && <p className={`mt-7 text-lg md:text-xl leading-snug opacity-95 ${align === "center" ? "mx-auto max-w-3xl" : "max-w-2xl"}`}>{sub}</p>}
        {cta && <div className="mt-9"><GetStarted dark /></div>}
        {children}
      </div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, sub, center = true }: { eyebrow?: string; title: ReactNode; sub?: ReactNode; center?: boolean }) {
  return (
    <div className={center ? "text-center mx-auto max-w-3xl" : "max-w-3xl"}>
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <h2 className="display h-lg">{title}</h2>
      {sub && <p className="mt-5 text-lg text-neutral-700">{sub}</p>}
    </div>
  );
}

export function CtaBand({ title = "Start transcribing in minutes", sub = "Create a free account — 10 minutes of transcription included, no card required." }: { title?: string; sub?: string }) {
  return (
    <section className="hero-purple grain halftone relative overflow-hidden text-white">
      <div className="wrap relative z-10 py-24 text-center">
        <h2 className="display h-xl mx-auto max-w-4xl">{title}</h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg opacity-95">{sub}</p>
        <div className="mt-9"><GetStarted dark /></div>
      </div>
    </section>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="mx-auto max-w-4xl divide-y divide-black/10 border-y border-black/10">
      {items.map((f) => (
        <details key={f.q} className="group py-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 display text-[1.7rem] leading-[1.05]">{f.q}
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-black/5 text-xl transition group-open:rotate-45">+</span></summary>
          <p className="mt-4 max-w-3xl text-lg text-neutral-700">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function Tiles({ variant = "a" }: { variant?: "a" | "b" }) {
  return variant === "a" ? (
    <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
      <div className="tile tile-orange floaty left-[9%] top-[76%] h-28 w-28 opacity-90" />
      <div className="tile tile-purple floaty right-[16%] top-[80%] h-72 w-72" style={{ animationDelay: "-3s" }}><div className="disc" /></div>
      <div className="tile tile-green left-[3%] top-[93%] h-16 w-16 opacity-80" />
    </div>
  ) : (
    <div aria-hidden className="pointer-events-none absolute inset-0 hidden md:block">
      <div className="tile tile-orange floaty left-[3%] top-[16%] h-48 w-48"><div className="disc" style={{ filter: "sepia(1) hue-rotate(-20deg) saturate(2)" }} /></div>
      <div className="tile tile-green right-[8%] top-[18%] h-24 w-24 opacity-90" />
      <div className="tile tile-pink floaty right-[2%] top-[58%] h-64 w-48" style={{ animationDelay: "-2s" }} />
      <div className="tile tile-purple left-[0%] top-[62%] h-56 w-20" />
    </div>
  );
}
