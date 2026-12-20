import type { Metadata } from "next";
import { PageHero, SectionHead, CtaBand } from "@/components/ui";
export const metadata: Metadata = { title: "About" };
const V = [{ t: "Verbatim first", d: "We write down what was said. Accents and dialects are information, not errors to be smoothed over." }, { t: "Context in, accuracy out", d: "The more you tell us about the speakers and vocabulary, the better the result." }, { t: "Honest by default", d: "We label what’s live, what’s early and what’s planned. No invented numbers, no pretend features." }, { t: "Private by default", d: "Your recordings and transcripts belong to you and are locked to your account." }];
export default function Page() {
  return (<>
    <PageHero tone="plum" title="We’re building speech tools for every voice" sub="AccentScribe exists because too much speech technology works best for the voices it was trained on, and far less well for everyone else." />
    <section className="wrap py-24"><SectionHead title="Why we exist" sub="People deserve to be understood the first time, whatever their accent. Accurate transcripts make meetings, classrooms, clinics and call centres fairer places to be heard." />
      <div className="mt-14 grid gap-5 md:grid-cols-2">{V.map((v) => <div key={v.t} className="card p-8"><h3 className="display h-md">{v.t}</h3><p className="mt-3 text-lg text-neutral-600">{v.d}</p></div>)}</div></section>
    <CtaBand /></>);
}
