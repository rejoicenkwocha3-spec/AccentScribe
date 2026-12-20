import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
export const metadata: Metadata = { title: "Privacy Policy" };
const S: [string, string][] = [
  ["What we collect", "Account details (name, email), the audio files and text you submit, the transcripts and generated audio we produce for you, usage counts, and the details you provide in contact forms."],
  ["How we use it", "To provide the service: authenticate you, process your recordings, store your results, meter usage and process payments. We do not sell your data."],
  ["AI processing", "To transcribe, analyse and synthesise speech, we send your audio or text to Google’s Gemini API from our servers. Google’s terms govern its processing of that data."],
  ["Storage and access", "Data is stored in Supabase (PostgreSQL and object storage). Row-level security and per-user storage folders restrict access to the account that created the data."],
  ["Payments", "Payments are handled by Stripe. We receive confirmation of payment and a customer reference, not your card details."],
  ["Retention and deletion", "You can delete transcripts and generated audio from your workspace at any time. To delete your account entirely, contact us."],
  ["Your rights", "Depending on where you live, you may have rights to access, correct, export or erase your data. Contact us to exercise them."],
  ["Sensitive data", "AccentScribe does not currently hold healthcare, government or other compliance certifications. Do not upload regulated data without agreeing terms with us first."],
];
export default function Page() {
  return (<><PageHero tone="ink" title="Privacy Policy" sub="How AccentScribe handles your data. Last updated December 20, 2026." cta={false} />
    <section className="wrap py-20"><div className="mx-auto max-w-3xl space-y-10">{S.map(([h, t]) => <div key={h}><h2 className="display h-md">{h}</h2><p className="mt-3 text-lg text-neutral-700">{t}</p></div>)}
      <p className="rounded-2xl bg-brass/30 p-5 text-sm">This policy is a starting template and should be reviewed by a qualified lawyer before launch.</p></div></section></>);
}
