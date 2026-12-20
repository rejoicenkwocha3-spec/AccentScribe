import Link from "next/link";
import type { Metadata } from "next";
import { PageHero, SectionHead } from "@/components/ui";
export const metadata: Metadata = { title: "Marketplace" };
const ITEMS: [string, string, string][] = [["File export (TXT · SRT · VTT · JSON)", "Available", "Download transcripts in four formats."], ["Subtitle workflows", "Available", "SRT and VTT for video editors and web players."], ["Zapier / automation", "Planned", "Trigger workflows when a transcript completes."], ["Google Drive", "Planned", "Import recordings and save transcripts."], ["Slack", "Planned", "Post summaries to a channel."], ["Public API", "Planned", "Programmatic access to transcription."]];
export default function Page() {
  return (<>
    <PageHero tone="ink" title="Marketplace" sub="Connectors and integrations. We list what’s available today and what’s planned — nothing more." cta={false} />
    <section className="wrap py-24"><SectionHead title="Integrations" /><div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {ITEMS.map(([t, s, d]) => <div key={t} className="card p-8"><span className={`mono rounded-full px-3 py-1 text-[0.7rem] ${s === "Available" ? "bg-phosphor/30" : "bg-black/5"}`}>{s}</span><h3 className="display h-md mt-5">{t}</h3><p className="mt-3 text-neutral-600">{d}</p></div>)}</div>
      <p className="mt-10 text-center">Need an integration? <Link href="/contact-us" className="link-u">Tell us what you use.</Link></p></section></>);
}
