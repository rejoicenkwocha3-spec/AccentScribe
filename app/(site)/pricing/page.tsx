import Link from "next/link";
import type { Metadata } from "next";
import { PageHero, SectionHead, CtaBand, Faq } from "@/components/ui";
import { PricingCards } from "@/components/Pricing";
import { PLANS, PAID_PLANS, PLAN_PERIOD, MAX_UPLOAD_BYTES, MAX_TTS_CHARS } from "@/lib/plans";
export const metadata: Metadata = { title: "Pricing" };

export default function Page() {
  const all = ["free", ...PAID_PLANS] as const;
  return (
    <>
      <PageHero tone="orange" title="Free to start. Priced to scale." sub="Speech-to-text, text-to-speech and audio intelligence. Start free, upgrade when your volume grows." />
      <section className="wrap -mt-10 relative z-10 pb-24">
        <div className="mb-5 rounded-[2rem] bg-white p-8 border border-[#e9e6e2] flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div><h3 className="display h-md">Free</h3><p className="mt-2 text-neutral-600">{PLANS.free.blurb} {PLANS.free.minutes} transcription minutes and {PLANS.free.characters.toLocaleString()} text-to-speech characters every month.</p></div>
          <Link href="/signup" className="btn btn-quartz shrink-0">Start for free</Link>
        </div>
        <PricingCards />
        <p className="mt-6 text-center text-sm text-neutral-500">Prices in USD per {PLAN_PERIOD}. Payments are processed securely by Stripe.</p>
      </section>
      <section className="wrap pb-24">
        <SectionHead title="Compare plans" sub="Allowances reset each billing period. Failed jobs are never counted." />
        <div className="mt-12 overflow-x-auto rounded-3xl border border-black/10 bg-white">
          <table className="w-full min-w-[40rem] text-left">
            <thead><tr className="border-b border-black/10">{["", ...all.map((id) => PLANS[id].name)].map((h) => <th key={h} className="mono px-6 py-5 text-[0.75rem] font-medium">{h}</th>)}</tr></thead>
            <tbody>
              {[["Price", (id: typeof all[number]) => PLANS[id].price ? `$${PLANS[id].price} / ${PLAN_PERIOD}` : "$0"],
                ["Transcription minutes", (id: typeof all[number]) => PLANS[id].minutes.toLocaleString()],
                ["Text-to-speech characters", (id: typeof all[number]) => PLANS[id].characters.toLocaleString()],
                ["Max upload per file", () => `${MAX_UPLOAD_BYTES / 1048576} MB`], ["Max characters per generation", () => MAX_TTS_CHARS.toLocaleString()],
                ["Speaker labels & timestamps", () => "✓"], ["Exports (TXT, SRT, VTT, JSON)", () => "✓"], ["Custom vocabulary", (id: typeof all[number]) => id === "free" ? "—" : "✓"],
                ["Support", (id: typeof all[number]) => id === "free" ? "Docs" : id === "starter" ? "Email" : "Priority"]].map(([label, fn]) => (
                <tr key={label as string} className="border-b border-black/5 last:border-0"><td className="px-6 py-4 font-medium">{label as string}</td>{all.map((id) => <td key={id} className="px-6 py-4">{(fn as (id: typeof all[number]) => string)(id)}</td>)}</tr>))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="wrap pb-24"><SectionHead eyebrow="FAQs" title="Pricing questions" /><div className="mt-12"><Faq items={[
        { q: "How does upgrading work?", a: "Choose a plan, pay through Stripe, and your plan is activated as soon as Stripe confirms the payment to us — usually within seconds." },
        { q: "What happens if I run out of minutes?", a: "New jobs are paused until the next period or until you upgrade. Existing transcripts stay available." },
        { q: "Can I cancel?", a: "Yes. Contact us and we’ll cancel your plan; you keep access until the paid period ends." },
        { q: "Need more than the Scale plan?", a: "Talk to us — we can arrange custom volumes." } ]} /></div>
        <p className="mt-8 text-center"><Link href="/contact-us" className="btn btn-dark">Contact sales</Link></p></section>
      <CtaBand />
    </>
  );
}
