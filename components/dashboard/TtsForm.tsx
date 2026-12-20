"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { TTS_VOICES } from "@/lib/gemini";
import { MAX_TTS_CHARS } from "@/lib/plans";

export function TtsForm({ charsLeft }: { charsLeft: number }) {
  const router = useRouter(); const [text, setText] = useState(""); const [voice, setVoice] = useState<string>(TTS_VOICES[0]);
  const [busy, setBusy] = useState(false); const [err, setErr] = useState<string | null>(null); const [url, setUrl] = useState<string | null>(null);
  async function go(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setErr(null); setUrl(null);
    const r = await fetch("/api/tts", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ text, voice }) });
    const j = await r.json().catch(() => ({})); setBusy(false);
    if (!r.ok) return setErr(j.error ?? "Generation failed."); setUrl(j.url); router.refresh();
  }
  return (
    <form onSubmit={go} className="card grid gap-5 p-6 md:p-8">
      <textarea value={text} onChange={(e) => setText(e.target.value)} maxLength={MAX_TTS_CHARS} rows={6} required placeholder="Type or paste any text here to try text-to-speech" aria-label="Text to speak" className="field" />
      <div className="flex flex-wrap items-center gap-4">
        <select value={voice} onChange={(e) => setVoice(e.target.value)} aria-label="Voice" className="field !w-auto min-w-48">{TTS_VOICES.map((v) => <option key={v}>{v}</option>)}</select>
        <button className="btn btn-quartz" disabled={busy || !text.trim()}>{busy ? "Generating…" : "Generate"}</button>
        <span className="mono ml-auto text-xs text-neutral-500">{text.length.toLocaleString()} / {MAX_TTS_CHARS.toLocaleString()} · {Math.floor(charsLeft).toLocaleString()} left</span>
      </div>
      {err && <p role="alert" className="rounded-xl bg-clay/10 px-4 py-3 text-sm text-clay">{err}</p>}
      {url && <div className="grid gap-3"><audio controls src={url} className="w-full" autoPlay /><a href={url} download="speech.wav" className="btn btn-light btn-sm justify-self-start">Download WAV</a></div>}
    </form>
  );
}
