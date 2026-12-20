import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
export const metadata: Metadata = { title: "Terms of Service" };
const S: [string, string][] = [
  ["Using AccentScribe", "You may use AccentScribe to transcribe and synthesise speech for lawful purposes. You are responsible for your account and for all activity under it."],
  ["Your content", "You retain all rights to the recordings and text you submit. You confirm that you have the right to submit them, including any consent required to record the people in them."],
  ["Acceptable use", "Do not use the service to infringe rights, to record people without lawful consent, to generate deceptive or harmful audio, or to attempt to disrupt or reverse-engineer the service."],
  ["AI output", "Transcripts, summaries and generated audio are produced by AI and may contain errors. Review output before relying on it, especially for medical, legal or safety-critical decisions."],
  ["Plans and payment", "Paid plans are billed through Stripe. Allowances reset each billing period and are not carried over. A plan is activated once Stripe confirms payment to us."],
  ["Availability", "AccentScribe is provided ‘as is’ and is a new service. We may change or discontinue features, and we do not guarantee uninterrupted availability."],
  ["Liability", "To the extent permitted by law, we are not liable for indirect or consequential losses arising from your use of the service."],
  ["Contact", "Questions about these terms? Use the contact page."],
];
export default function Page() {
  return (<><PageHero tone="ink" title="Terms of Service" sub="Plain-language terms for using AccentScribe. Last updated December 20, 2026." cta={false} />
    <section className="wrap py-20"><div className="mx-auto max-w-3xl space-y-10">{S.map(([h, t]) => <div key={h}><h2 className="display h-md">{h}</h2><p className="mt-3 text-lg text-neutral-700">{t}</p></div>)}
      <p className="rounded-2xl bg-brass/30 p-5 text-sm">These terms are a starting template and should be reviewed by a qualified lawyer before launch.</p></div></section></>);
}
