"use client";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { MAX_UPLOAD_BYTES } from "@/lib/plans";

const LANGS = ["auto", "English", "Spanish", "French", "German", "Portuguese", "Italian", "Dutch", "Russian", "Arabic", "Hindi", "Mandarin Chinese", "Japanese", "Korean", "Swahili", "Yoruba", "Igbo", "Hausa"];
const EXT_MIME: Record<string, string> = { mp3: "audio/mpeg", wav: "audio/wav", m4a: "audio/mp4", ogg: "audio/ogg", flac: "audio/flac", webm: "audio/webm", mp4: "video/mp4", aac: "audio/aac" };

export function TranscribeForm({ minutesLeft }: { minutesLeft: number }) {
  const router = useRouter(); const input = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null); const [drag, setDrag] = useState(false);
  const [stage, setStage] = useState<"idle" | "uploading" | "transcribing">("idle"); const [err, setErr] = useState<string | null>(null);

  function pick(f: File | undefined) {
    setErr(null); if (!f) return;
    const ext = f.name.split(".").pop()?.toLowerCase() ?? "";
    if (!EXT_MIME[ext]) return setErr("Unsupported file type. Use MP3, WAV, M4A, OGG, FLAC, WEBM or MP4.");
    if (f.size > MAX_UPLOAD_BYTES) return setErr(`File is too large. The limit is ${MAX_UPLOAD_BYTES / 1048576} MB.`);
    setFile(f);
  }
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); if (!file) return setErr("Choose a file first."); setErr(null);
    const f = new FormData(e.currentTarget);
    const ext = file.name.split(".").pop()!.toLowerCase(); const mime = EXT_MIME[ext];
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser(); if (!user) return setErr("Your session expired. Please sign in again.");
    setStage("uploading");
    const path = `${user.id}/${crypto.randomUUID()}.${ext}`;
    const up = await supabase.storage.from("audio").upload(path, file, { contentType: mime });
    if (up.error) { setStage("idle"); return setErr(`Upload failed: ${up.error.message}`); }
    setStage("transcribing");
    const res = await fetch("/api/transcribe", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({
      path, fileName: file.name, mimeType: mime, language: f.get("language"), accentHint: String(f.get("accent") || "") || undefined,
      diarize: f.get("diarize") === "on", intelligence: f.get("intelligence") === "on",
      keyterms: String(f.get("keyterms") || "").split(/[,\n]/).map((s) => s.trim()).filter(Boolean).slice(0, 50),
    }) });
    const j = await res.json().catch(() => ({}));
    if (!res.ok) { setStage("idle"); if (!j.id) await supabase.storage.from("audio").remove([path]); return setErr(j.error ?? "Transcription failed."); }
    router.push(`/dashboard/transcripts/${j.id}`); router.refresh();
  }
  const busy = stage !== "idle";
  return (
    <form onSubmit={submit} className="grid gap-6 lg:grid-cols-5">
      <div className="lg:col-span-3">
        <div onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)} onDrop={(e) => { e.preventDefault(); setDrag(false); pick(e.dataTransfer.files[0]); }}
          onClick={() => !busy && input.current?.click()} role="button" tabIndex={0} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && input.current?.click()} aria-label="Choose an audio file"
          className={`grid min-h-80 cursor-pointer place-items-center rounded-[2rem] border-2 border-dashed p-8 text-center transition ${drag ? "border-quartz bg-quartz/10" : "border-black/20 bg-white hover:border-led"}`}>
          <input ref={input} type="file" accept=".mp3,.wav,.m4a,.ogg,.flac,.webm,.mp4,.aac,audio/*,video/mp4,video/webm" hidden onChange={(e) => pick(e.target.files?.[0])} />
          {file ? <div><p className="display h-md break-all">{file.name}</p><p className="mt-2 text-neutral-600">{(file.size / 1048576).toFixed(2)} MB · click to change</p></div>
            : <div><p className="display h-md">Drop a recording here</p><p className="mt-3 text-neutral-600">or click to browse · MP3, WAV, M4A, OGG, FLAC, WEBM, MP4 · up to {MAX_UPLOAD_BYTES / 1048576} MB</p></div>}
        </div>
      </div>
      <div className="card grid content-start gap-4 p-6 lg:col-span-2">
        <label className="grid gap-1.5"><span className="eyebrow">Language</span><select name="language" defaultValue="auto" className="field">{LANGS.map((l) => <option key={l} value={l}>{l === "auto" ? "Detect automatically" : l}</option>)}</select></label>
        <label className="grid gap-1.5"><span className="eyebrow">Expected accent (optional)</span><input name="accent" maxLength={80} placeholder="e.g. Nigerian English" className="field" /></label>
        <label className="grid gap-1.5"><span className="eyebrow">Keyterms (comma or line separated)</span><textarea name="keyterms" rows={3} placeholder="AccentScribe, Okonkwo, Ikeja" className="field" /></label>
        <label className="flex items-center gap-3"><input type="checkbox" name="diarize" defaultChecked className="h-5 w-5 accent-led" /> Label speakers</label>
        <label className="flex items-center gap-3"><input type="checkbox" name="intelligence" defaultChecked className="h-5 w-5 accent-led" /> Summary, topics &amp; sentiment</label>
        <p className="text-sm text-neutral-500">{minutesLeft.toFixed(1)} minutes left this period.</p>
        {err && <p role="alert" className="rounded-xl bg-clay/10 px-4 py-3 text-sm text-clay">{err}</p>}
        <button className="btn btn-quartz btn-block" disabled={busy || !file}>{stage === "uploading" ? "Uploading…" : stage === "transcribing" ? "Transcribing — this can take a minute…" : "Start transcription"}</button>
      </div>
    </form>
  );
}
