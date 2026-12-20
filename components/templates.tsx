import Link from "next/link";
import { PageHero, SectionHead, CtaBand, Faq, Wave } from "./ui";
import { POSTS } from "@/lib/blog";
import { SOLUTIONS, type Product, type Solution } from "@/lib/pages";

export function RelatedPosts({ n = 3 }: { n?: number }) {
  return (
    <section className="wrap py-24">
      <div className="mb-8 flex items-end justify-between"><h2 className="display h-lg">Related articles</h2><Link href="/blog" className="btn btn-light btn-sm">View all</Link></div>
      <div className="grid gap-5 md:grid-cols-3">
        {POSTS.slice(0, n).map((p) => (
          <Link key={p.slug} href={`/blog/${p.slug}`} className="card group p-6 transition hover:-translate-y-1 hover:shadow-xl">
            <p className="eyebrow">{p.category}</p><h3 className="display mt-4 text-[1.7rem] leading-[1.05] group-hover:underline underline-offset-4">{p.title}</h3>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function ProductPage({ p }: { p: Product }) {
  return (
    <>
      <PageHero tone={p.tone} title={p.title} sub={p.sub} eyebrow={p.early ? "Early access" : undefined}>
        {p.early && <div className="mt-6"><Link href="/contact-us?type=Product%20question" className="mono text-sm underline underline-offset-4">Request early access →</Link></div>}
        <div className="mx-auto mt-14 max-w-4xl rounded-3xl border border-white/25 bg-white/10 p-6 backdrop-blur-sm"><Wave bars={40} className="mx-auto h-24 justify-center text-white/90" /></div>
      </PageHero>

      <section className="wrap py-24">
        <SectionHead title={p.title2} sub={p.sub2} />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {p.features.map((f, i) => (
            <div key={f.t} className="card p-8">
              <span className="mono grid h-10 w-10 place-items-center rounded-full bg-quartz/20 text-sm">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="display h-md mt-6">{f.t}</h3><p className="mt-3 text-neutral-600">{f.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap pb-24">
        <SectionHead title="See it in action" />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {p.useCases.map((slug) => { const s = SOLUTIONS.find((x) => x.slug === slug)!; return (
            <Link key={slug} href={`/solutions/${slug}`} className={`hero-${s.tone} grain relative flex min-h-48 flex-col justify-between overflow-hidden rounded-3xl p-6 text-white transition hover:-translate-y-1`}>
              <span className="relative z-10 display text-[1.9rem]">{s.title.split(/[.,]/)[0]}</span><span className="relative z-10 mono text-[0.75rem]">Learn more →</span>
            </Link>); })}
        </div>
      </section>

      <section className="wrap pb-24">
        <div className="grid grid-cols-2 gap-y-12 text-center md:grid-cols-3">
          {p.facts.map((f) => <div key={f.l}><p className="display text-[clamp(3rem,7vw,5.5rem)]">{f.n}</p><p className="mt-2 text-lg text-neutral-600">{f.l}</p></div>)}
        </div>
      </section>

      <section className="wrap pb-24">
        <SectionHead title={p.modelsTitle} />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {p.models.map((m) => (
            <div key={m.name} className="card p-8">
              <h3 className="display h-lg">{m.name}</h3><p className="mt-4 text-lg text-neutral-600">{m.d}</p>
              <p className="mono mt-6 text-[0.75rem] text-neutral-500">{m.tags.join("  ·  ")}</p>
              <Link href="/signup" className="btn btn-light btn-sm mt-8">Get started</Link>
            </div>
          ))}
        </div>
      </section>

      <RelatedPosts />
      <section className="wrap pb-24"><SectionHead eyebrow="FAQs" title="Frequently asked questions" /><div className="mt-12"><Faq items={p.faqs} /></div></section>
      <CtaBand />
    </>
  );
}

export function SolutionPage({ s }: { s: Solution }) {
  return (
    <>
      <PageHero tone={s.tone} eyebrow={s.kind} title={s.title} sub={s.sub} />
      {s.note && <div className="wrap -mt-8 relative z-10"><p className="rounded-2xl border border-black/10 bg-brass/30 p-5 text-[0.95rem]"><strong>Please note:</strong> {s.note}</p></div>}
      <section className="wrap py-24">
        <SectionHead title="What you get" />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {s.points.map((p) => <div key={p.t} className="card p-8"><h3 className="display h-md">{p.t}</h3><p className="mt-3 text-lg text-neutral-600">{p.d}</p></div>)}
        </div>
      </section>
      <section className="wrap pb-24">
        <SectionHead title="How it works" />
        <ol className="mt-12 grid gap-5 md:grid-cols-3">
          {s.steps.map((t, i) => <li key={t} className="card p-8"><span className="display text-[4rem] text-quartz">{i + 1}</span><p className="display h-md mt-2">{t}</p></li>)}
        </ol>
      </section>
      <section className="wrap pb-24"><SectionHead eyebrow="FAQs" title="Good questions" /><div className="mt-12"><Faq items={s.faqs} /></div></section>
      <section className="wrap pb-24 text-center">
        <p className="eyebrow mb-6">More solutions</p>
        <div className="flex flex-wrap justify-center gap-3">{SOLUTIONS.filter((x) => x.slug !== s.slug).map((x) => <Link key={x.slug} href={`/solutions/${x.slug}`} className="btn btn-light btn-sm">{x.title.split(/[.,]/)[0].replace(/^(A |Transcripts for |Clearer transcripts for )/, "")}</Link>)}</div>
      </section>
      <CtaBand />
    </>
  );
}
