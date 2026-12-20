import Link from "next/link";
import { Tiles, Wave, SectionHead } from "@/components/ui";
import { StackExplorer, Principles, Recipes } from "@/components/home";
import { PricingCards } from "@/components/Pricing";
import { ContactForm } from "@/components/ContactForm";
import { POSTS } from "@/lib/blog";
import { PLANS, MAX_UPLOAD_BYTES } from "@/lib/plans";
import { TTS_VOICES } from "@/lib/gemini";

const STACK = [
  { label: "Audio upload", tone: "hero-ink", text: "Drop in MP3, WAV, M4A, OGG, FLAC, WEBM or MP4 recordings. Files are stored privately in your own folder." },
  { label: "Speech-to-text", tone: "hero-plum", text: "Verbatim, punctuated transcripts with timestamps, plus the language and accent we hear." },
  { label: "Speaker labels", tone: "hero-purple", text: "Conversations are split by speaker so you can follow who said what." },
  { label: "Custom vocabulary", tone: "hero-umber", text: "Give us the names and terms that matter and we’ll spell them your way." },
  { label: "Audio intelligence", tone: "hero-glass", text: "A summary, key topics and overall sentiment for every transcript, generated on request." },
  { label: "Export & storage", tone: "hero-ink", text: "Download TXT, SRT, VTT or JSON. Your transcripts stay in your workspace until you delete them." },
  { label: "Text-to-speech", tone: "hero-orange", text: `Turn text into natural speech with ${TTS_VOICES.length} voices, ready to download as WAV.` },
];

const FACTS = [
  { n: "7", l: "audio & video upload formats" }, { n: "4", l: "transcript export formats" },
  { n: String(TTS_VOICES.length), l: "text-to-speech voices" }, { n: `${PLANS.free.minutes} min`, l: "free transcription each month" },
];

const RECIPES = [
  { title: "Transcribe an interview with speaker labels", text: "Upload the recording, switch on speaker labels, and get a timestamped transcript you can search and export.", href: "/dashboard/transcribe" },
  { title: "Subtitle a video", text: "Turn any completed transcript into an SRT or VTT file for your editor or video player.", href: "/dashboard/transcribe" },
  { title: "Spell product names right", text: "Add up to 50 keyterms so names, brands and jargon come out exactly as you write them.", href: "/dashboard/transcribe" },
  { title: "Hear your script read aloud", text: "Paste text, pick a voice, and download natural-sounding speech as a WAV file.", href: "/dashboard/tts" },
];

const PRINCIPLES = [
  { quote: "An accent is not an error. Our job is to write down what was said, not to smooth it into what a model expected to hear.", who: "Verbatim first", role: "The AccentScribe team" },
  { quote: "Tell us what to expect — the accent, the names, the jargon — and we’ll use it. Context beats guesswork every time.", who: "Context in, accuracy out", role: "The AccentScribe team" },
  { quote: "Your recordings are yours. Every table is locked down per user, and you can delete a transcript whenever you like.", who: "Private by default", role: "The AccentScribe team" },
];

export default function Home() {
  return (
    <>
      {/* 1 Hero */}
      <section className="hero-plum grain halftone relative min-h-[44rem] overflow-hidden text-white md:min-h-[52rem] lg:min-h-[64rem]">
        <div className="wrap relative z-10 pt-44 text-center md:pt-52">
          <h1 className="display h-hero mx-auto max-w-6xl rise">Transcribe every accent, accurately.</h1>
          <p className="mx-auto mt-9 max-w-4xl text-lg leading-snug md:text-[1.7rem] rise" style={{ animationDelay: ".1s" }}>
            AccentScribe turns recordings into clean, speaker-labelled transcripts that hold up across accents, dialects and real-world audio — with text-to-speech and audio intelligence in the same workspace.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3 rise" style={{ animationDelay: ".2s" }}>
            <Link href="/signup" className="btn btn-quartz">Get started</Link>
            <Link href="/login" className="btn btn-ghost">Sign in</Link>
          </div>
        </div>
        <Tiles variant="a" />
      </section>

      {/* 2 Launch banner */}
      <section className="wrap -mt-24 relative z-10 pb-4 md:-mt-40">
        <div className="card overflow-hidden">
          <div className="hero-ink grain relative grid h-64 place-items-center text-quartz md:h-96"><Wave bars={44} className="h-40 md:h-56" /></div>
          <div className="px-6 py-14 text-center">
            <h2 className="display h-lg mx-auto max-w-2xl">Meet AccentScribe, the workspace for speech that sounds like real life.</h2>
            <Link href="/blog/introducing-accentscribe" className="btn btn-light mt-9">Read the launch note</Link>
          </div>
        </div>
      </section>

      {/* 3 Formats strip */}
      <section className="wrap py-24 text-center">
        <p className="eyebrow">Bring the recordings you already have</p>
        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-y-8 text-neutral-500 sm:grid-cols-4 lg:grid-cols-7">
          {["MP3", "WAV", "M4A", "OGG", "FLAC", "WEBM", "MP4"].map((f) => <span key={f} className="display text-[2.2rem] tracking-wide">{f}</span>)}
        </div>
      </section>

      {/* 4 Stack explorer */}
      <section className="wrap pb-24"><StackExplorer items={STACK} /></section>

      {/* 5 Facts */}
      <section className="wrap pb-28">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-y-16 text-center">
          {FACTS.map((f) => <div key={f.l}><p className="display text-[clamp(3.6rem,8vw,6.5rem)]">{f.n}</p><p className="mt-3 text-lg text-neutral-600">{f.l}</p></div>)}
        </div>
        <p className="mt-10 text-center text-sm text-neutral-500">Uploads up to {MAX_UPLOAD_BYTES / 1048576} MB per file.</p>
      </section>

      {/* 6 Recipes */}
      <section className="wrap pb-28">
        <p className="eyebrow mb-6 text-center">Start in minutes</p>
        <Recipes items={RECIPES} />
      </section>

      {/* 7 Principles */}
      <section className="wrap pb-28"><Principles slides={PRINCIPLES} /></section>

      {/* 8 Community */}
      <section className="relative overflow-hidden pb-32 pt-10 text-center">
        <Tiles variant="b" />
        <div className="wrap relative z-10 py-24">
          <h2 className="display h-xl mx-auto max-w-4xl">We’re building over here</h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-neutral-700">AccentScribe is new and moving fast. We read every message and let your feedback set the roadmap.</p>
          <Link href="/docs" className="btn btn-dark mt-9">See the docs</Link>
          <p className="display h-md mt-24">Talk shop with people who get it</p>
          <p className="mx-auto mt-4 max-w-md text-neutral-600">Questions, feature requests, or a recording that tripped us up? Send it our way.</p>
          <Link href="/contact-us" className="btn btn-light mt-7">Come say hello</Link>
        </div>
      </section>

      {/* 9 Pricing */}
      <section className="wrap pb-28">
        <SectionHead eyebrow="Pricing" title="Pricing built for real work" sub="Every plan runs on the same engine. Only the monthly allowance changes." />
        <div className="mt-14"><PricingCards /></div>
        <p className="mt-6 text-center text-neutral-600">Not ready yet? The <Link href="/signup" className="link-u">Free plan</Link> includes {PLANS.free.minutes} transcription minutes every month.</p>
      </section>

      {/* 10 Articles */}
      <section className="wrap pb-28">
        <div className="mb-8 flex items-end justify-between"><h2 className="display h-lg">Articles</h2><Link href="/blog" className="btn btn-light btn-sm">View all</Link></div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {POSTS.map((p, k) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="card group flex min-h-80 flex-col justify-between p-6 transition hover:-translate-y-1 hover:shadow-xl">
              <div className={`h-28 rounded-2xl grain ${["hero-plum", "hero-glass", "hero-umber", "hero-purple"][k % 4]}`} aria-hidden />
              <div><h3 className="display mt-6 text-[1.55rem] leading-[1.05] group-hover:underline underline-offset-4">{p.title}</h3><p className="eyebrow mt-4">{p.category}</p></div>
            </Link>
          ))}
        </div>
      </section>

      {/* 11 Contact */}
      <section className="hero-orange grain halftone relative overflow-hidden text-ink">
        <div className="wrap relative z-10 py-24 text-center">
          <h2 className="display h-xl mx-auto max-w-4xl">Speak with a voice AI expert</h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg">Get help with speech-to-text, text-to-speech and audio workflows built around your speakers.</p>
          <div className="mt-12"><ContactForm heading="Tell us about your project" /></div>
        </div>
      </section>
    </>
  );
}
