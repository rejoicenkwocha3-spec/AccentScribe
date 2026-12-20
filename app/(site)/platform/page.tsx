import Link from "next/link";
import type { Metadata } from "next";
import { PageHero, SectionHead, CtaBand, Faq } from "@/components/ui";
export const metadata: Metadata = { title: "Voice AI platform" };

const BENEFITS = [
  { t: "One workspace, whole workflow", d: "Upload, transcribe, review, summarise, export and speak — all under one account and one usage meter." },
  { t: "Built to listen to everyone", d: "Verbatim output and accent hints mean fewer ‘corrected’ words and more of what was actually said." },
  { t: "Consistent from first file to fiftieth", d: "The same pipeline, validation and structure every time, so exports and data always look the same." },
  { t: "Tuned to your vocabulary", d: "Supply up to 50 keyterms per recording to lock in names, brands and jargon." },
  { t: "Private by design", d: "Row-level security on every table and per-user storage folders keep your recordings yours." },
  { t: "Honest about what’s live", d: "Features that aren’t built yet are labelled as such, so you can plan with confidence." },
];
const LAYERS = [
  { t: "Workspace", d: "A browser dashboard for uploads, transcripts, speech generation, usage and billing.", href: "/dashboard", cta: "Open the workspace" },
  { t: "Processing", d: "Server-side jobs validate every request, check your allowance, and store structured results.", href: "/docs", cta: "Read how it works" },
  { t: "Models", d: "Speech recognition, summarisation and text-to-speech powered by Google’s Gemini models.", href: "/product/speech-to-text", cta: "See the models" },
  { t: "Data & security", d: "Supabase Postgres with row-level security, private storage and authenticated access.", href: "/privacy", cta: "See our privacy approach" },
];
export default function Page() {
  return (
    <>
      <PageHero tone="plum" title="A voice AI platform for real-world audio" sub="One platform for speech-to-text, text-to-speech and audio intelligence — designed around the way people actually sound." />
      <section className="wrap py-24">
        <SectionHead title="Everything the full workflow gives you" sub="Most speech tooling is stitched together from parts never meant to work as one. AccentScribe keeps the path from recording to deliverable in a single place." />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{BENEFITS.map((b) => <div key={b.t} className="card p-8"><h3 className="display h-md">{b.t}</h3><p className="mt-3 text-neutral-600">{b.d}</p></div>)}</div>
      </section>
      <section className="wrap pb-24">
        <SectionHead title="Four layers, one platform" sub="From the screen you use to the data store behind it." />
        <div className="mt-14 grid gap-5 md:grid-cols-2">{LAYERS.map((l, i) => (
          <div key={l.t} className="card flex flex-col p-8"><p className="mono text-sm text-neutral-500">0{i + 1}</p><h3 className="display h-lg mt-3">{l.t}</h3><p className="mt-4 flex-1 text-lg text-neutral-600">{l.d}</p><Link href={l.href} className="btn btn-light btn-sm mt-8 self-start">{l.cta}</Link></div>))}</div>
      </section>
      <section className="wrap pb-24">
        <SectionHead title="What’s live, and what’s next" />
        <div className="mx-auto mt-12 max-w-4xl overflow-hidden rounded-3xl border border-black/10 bg-white">
          {[["Speech-to-text (file upload)", "Live"], ["Text-to-speech", "Live"], ["Audio intelligence", "Live"], ["Exports: TXT · SRT · VTT · JSON", "Live"], ["Voice Agent", "Early access"], ["Public API & SDKs", "Planned"], ["Real-time streaming", "Planned"], ["Team workspaces", "Planned"]].map(([k, v]) => (
            <div key={k} className="flex items-center justify-between border-b border-black/10 px-6 py-4 last:border-0"><span className="text-lg">{k}</span><span className={`mono rounded-full px-3 py-1 text-[0.7rem] ${v === "Live" ? "bg-phosphor/30" : v === "Planned" ? "bg-black/5" : "bg-quartz/25"}`}>{v}</span></div>))}
        </div>
      </section>
      <section className="wrap pb-24"><SectionHead eyebrow="FAQs" title="About the platform" /><div className="mt-12"><Faq items={[
        { q: "Which AI models power AccentScribe?", a: "Transcription, analysis and speech generation use Google’s Gemini models, called from our servers. Audio you submit is sent to Google for processing." },
        { q: "Can I self-host or run on-premises?", a: "Not today. AccentScribe is a hosted service." },
        { q: "Is there an API?", a: "A public API isn’t available yet. It’s on our roadmap; let us know your use case." } ]} /></div></section>
      <CtaBand />
    </>
  );
}
