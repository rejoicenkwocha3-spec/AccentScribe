import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
export const metadata: Metadata = { title: "Changelog" };
export default function Page() {
  return (<><PageHero tone="ink" title="Changelog" sub="What shipped, and when." cta={false} />
    <section className="wrap py-20"><div className="mx-auto max-w-3xl"><div className="card p-8"><p className="mono text-sm text-neutral-500">December 20, 2026</p><h2 className="display h-md mt-3">AccentScribe launches</h2>
      <ul className="mt-4 list-disc space-y-1.5 pl-6 text-lg text-neutral-700"><li>Accent-aware speech-to-text for uploaded recordings, with speaker labels and timestamps</li><li>Audio intelligence: summary, topics, sentiment, language and accent detection</li><li>Text-to-speech with twelve voices</li><li>TXT, SRT, VTT and JSON exports</li><li>Free, Starter, Growth and Scale plans</li></ul></div></div></section></>);
}
