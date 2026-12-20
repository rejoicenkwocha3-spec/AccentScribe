import type { Metadata } from "next";
import { PageHero, SectionHead, CtaBand } from "@/components/ui";
export const metadata: Metadata = { title: "Languages & accents" };
const LANGS = ["English", "Spanish", "French", "German", "Portuguese", "Italian", "Dutch", "Russian", "Polish", "Turkish", "Arabic", "Hebrew", "Hindi", "Bengali", "Urdu", "Tamil", "Mandarin Chinese", "Cantonese", "Japanese", "Korean", "Vietnamese", "Thai", "Indonesian", "Swahili", "Yoruba", "Igbo", "Hausa", "Ukrainian", "Greek", "Swedish"];
const ACCENTS = ["Nigerian English", "Indian English", "Scottish English", "Irish English", "Australian English", "South African English", "Caribbean English", "Singaporean English", "American English (regional)", "British English (regional)", "Latin American Spanish", "Canadian French"];
export default function Page() {
  return (
    <>
      <PageHero tone="glass" title="Built for how the world speaks" sub="AccentScribe detects the spoken language automatically, or you can set it. Accent hints help with regional varieties." />
      <section className="wrap py-24">
        <SectionHead title="Languages we target" sub="A representative list. Quality varies by language, audio and accent — test with your own recordings before relying on any language." />
        <div className="mx-auto mt-12 flex max-w-5xl flex-wrap justify-center gap-3">{LANGS.map((l) => <span key={l} className="rounded-full border border-black/10 bg-white px-5 py-2.5 text-lg">{l}</span>)}</div>
      </section>
      <section className="wrap pb-24">
        <SectionHead title="Accent hints" sub="Tell us the accent you expect and we’ll use it to resolve ambiguous sounds. Examples:" />
        <div className="mx-auto mt-12 flex max-w-5xl flex-wrap justify-center gap-3">{ACCENTS.map((l) => <span key={l} className="rounded-full bg-quartz/20 px-5 py-2.5 text-lg">{l}</span>)}</div>
      </section>
      <CtaBand />
    </>
  );
}
