"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { Wave } from "./ui";

export interface StackItem { label: string; text: string; tone: string }

export function StackExplorer({ items }: { items: StackItem[] }) {
  const [i, setI] = useState(items.length - 1);
  const it = items[i];
  return (
    <div className="card p-6 md:p-10">
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <p className="eyebrow mb-8">The whole voice workflow in one platform.</p>
          <ul>
            {items.map((x, n) => (
              <li key={x.label}>
                <button onMouseEnter={() => setI(n)} onFocus={() => setI(n)} onClick={() => setI(n)} aria-pressed={n === i}
                  className={`display block text-left text-[clamp(2rem,4.4vw,3.6rem)] leading-[1.12] transition-colors ${n === i ? "text-ink" : "text-neutral-400 hover:text-neutral-600"}`}>{x.label}</button>
              </li>
            ))}
          </ul>
        </div>
        <div className={`relative min-h-[22rem] overflow-hidden rounded-3xl grain halftone ${it.tone} text-white`} aria-live="polite">
          <div className="absolute inset-0 grid place-items-center opacity-90"><Wave bars={22} className="h-40" /></div>
          <p className="absolute inset-x-0 bottom-0 p-7 display text-[clamp(1.5rem,2.4vw,2.1rem)] leading-[1.1] bg-gradient-to-t from-black/55 to-transparent pt-24">{it.text}</p>
        </div>
      </div>
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        <Link href="/signup" className="btn btn-quartz btn-block">Get started</Link>
        <Link href="/platform" className="btn btn-light btn-block">Explore the platform</Link>
      </div>
    </div>
  );
}

export function Principles({ slides }: { slides: { quote: string; who: string; role: string }[] }) {
  const [n, setN] = useState(0);
  const s = slides[n];
  return (
    <div className="relative overflow-hidden rounded-[2rem] hero-umber grain halftone text-white">
      <div className="relative z-10 px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="display h-xl">Principles we build by</h2>
          <p className="mt-6 text-lg">The ideas that shape every decision in the product, in our own words.</p>
          <Link href="/about" className="btn btn-white mt-8">Read our story</Link>
        </div>
        <figure className="mx-auto mt-14 flex min-h-[22rem] max-w-6xl flex-col justify-between rounded-3xl border border-white/25 bg-white/10 p-8 backdrop-blur-sm md:p-10" aria-live="polite">
          <p className="mono text-sm opacity-80">Principle {n + 1} / {slides.length}</p>
          <blockquote className="display my-8 text-[clamp(1.7rem,3.4vw,2.8rem)] leading-[1.05]">{s.quote}</blockquote>
          <figcaption><span className="block text-lg font-medium">{s.who}</span><span className="opacity-80">{s.role}</span></figcaption>
        </figure>
        <div className="mx-auto mt-8 flex max-w-6xl items-center justify-between">
          <div className="flex gap-2">{slides.map((_, k) => <button key={k} aria-label={`Show principle ${k + 1}`} onClick={() => setN(k)} className={`h-3.5 w-3.5 rounded-full border border-white ${k === n ? "bg-white" : ""}`} />)}</div>
          <div className="flex gap-3">
            <button aria-label="Previous" onClick={() => setN((n + slides.length - 1) % slides.length)} className="grid h-12 w-12 place-items-center rounded-full border border-white/50 hover:bg-white/15">←</button>
            <button aria-label="Next" onClick={() => setN((n + 1) % slides.length)} className="grid h-12 w-12 place-items-center rounded-full border border-white/50 hover:bg-white/15">→</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Recipes({ items }: { items: { title: string; text: string; href: string }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div>
      <div ref={ref} className="scroll-snap-x -mx-5 flex gap-5 overflow-x-auto px-5 pb-4 md:-mx-10 md:px-10">
        {items.map((r) => (
          <Link key={r.title} href={r.href} className="card group flex w-[min(82vw,26rem)] shrink-0 flex-col p-7 transition hover:-translate-y-1 hover:shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <h3 className="display text-[1.9rem]">{r.title}</h3>
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-black/5 transition group-hover:bg-quartz">→</span>
            </div>
            <p className="mt-6 text-[1.05rem] text-neutral-600">{r.text}</p>
          </Link>
        ))}
      </div>
      <div className="mt-4 hidden justify-end gap-3 md:flex">
        <button aria-label="Scroll left" onClick={() => ref.current?.scrollBy({ left: -420, behavior: "smooth" })} className="grid h-11 w-11 place-items-center rounded-full bg-black/5 hover:bg-black/10">←</button>
        <button aria-label="Scroll right" onClick={() => ref.current?.scrollBy({ left: 420, behavior: "smooth" })} className="grid h-11 w-11 place-items-center rounded-full bg-black/5 hover:bg-black/10">→</button>
      </div>
    </div>
  );
}
