import Link from "next/link";
import type { Metadata } from "next";
import { PageHero, Faq } from "@/components/ui";
import { MAX_UPLOAD_BYTES, MAX_TTS_CHARS, PLANS } from "@/lib/plans";
export const metadata: Metadata = { title: "Docs" };
export default function Page() {
  return (<>
    <PageHero tone="ink" title="Documentation" sub="How AccentScribe works, in practical terms." cta={false} />
    <section className="wrap py-20"><div className="mx-auto max-w-3xl space-y-14 text-lg text-neutral-800">
      <div><h2 className="display h-lg">Quick start</h2><ol className="mt-5 list-decimal space-y-2 pl-6"><li><Link href="/signup" className="link-u">Create an account</Link> and confirm your email.</li><li>Open <Link href="/dashboard/transcribe" className="link-u">Transcribe</Link> and drop in a recording.</li><li>Choose language, accent, speaker labels and keyterms, then start.</li><li>Open the finished transcript to review, search and export.</li></ol></div>
      <div><h2 className="display h-lg">Limits</h2><ul className="mt-5 list-disc space-y-2 pl-6"><li>Audio: MP3, WAV, M4A, OGG, FLAC, WEBM, MP4 — up to {MAX_UPLOAD_BYTES / 1048576} MB per file.</li><li>Text-to-speech: up to {MAX_TTS_CHARS.toLocaleString()} characters per generation.</li><li>Keyterms: up to 50 per upload.</li><li>Free plan: {PLANS.free.minutes} transcription minutes and {PLANS.free.characters.toLocaleString()} speech characters per month.</li></ul></div>
      <div><h2 className="display h-lg">Exports</h2><p className="mt-5">Each completed transcript can be downloaded as TXT (with timestamps), SRT, VTT (subtitles) or JSON (segments, speakers, summary, topics, sentiment, language and accent).</p></div>
      <div><h2 className="display h-lg">Usage</h2><p className="mt-5">Transcription is metered in audio minutes, read from the file’s own metadata; text-to-speech in input characters. Failed jobs are not charged. Your dashboard shows the live balance.</p></div>
      <div><h2 className="display h-lg">API</h2><p className="mt-5">A public API is not available yet. It’s planned — <Link href="/contact-us" className="link-u">tell us what you’d build</Link>.</p></div>
      <div><h2 className="display h-lg">FAQ</h2><div className="mt-6"><Faq items={[{ q: "Why did my transcript fail?", a: "Common causes: unsupported or corrupted audio, silence, or temporary AI-service errors. Failed jobs aren’t charged — try again or contact us." }, { q: "Where is my data stored?", a: "In your private folder in Supabase storage, protected by row-level security." }, { q: "How do I delete my data?", a: "Delete any transcript from its page. For full account deletion, contact us." }]} /></div></div>
    </div></section></>);
}
