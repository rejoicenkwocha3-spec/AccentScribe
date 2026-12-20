import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { PageTitle, StatusPill } from "@/components/dashboard/bits";
import { DeleteButton } from "@/components/dashboard/Actions";
import { clock, type Segment } from "@/lib/formats";
export const metadata = { title: "Transcript" };

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params; const supabase = await createClient();
  const { data: t } = await supabase.from("transcripts").select("*").eq("id", id).maybeSingle();
  if (!t) notFound();
  const { data: signed } = await supabase.storage.from("audio").createSignedUrl(t.file_path, 3600);
  const segs = (t.segments ?? []) as Segment[];
  const colors = ["text-led", "text-bakelite", "text-glass", "text-clay", "text-phosphor"];
  const speakers: string[] = t.speakers ?? [];
  return (
    <>
      <PageTitle title={t.title} sub={`${new Date(t.created_at).toLocaleString()}${t.duration_seconds ? ` · ${clock(Number(t.duration_seconds))}` : ""}`}
        action={<div className="flex flex-wrap items-center gap-2"><StatusPill s={t.status} /><DeleteButton table="transcripts" id={t.id} filePath={t.file_path} bucket="audio" redirectTo="/dashboard/transcripts" /></div>} />
      {signed?.signedUrl && <audio controls src={signed.signedUrl} className="mb-6 w-full" />}
      {t.status === "failed" && <div className="mb-6 rounded-2xl bg-clay/10 p-5 text-clay" role="alert">Transcription failed: {t.error ?? "unknown error"}. You were not charged. <Link href="/dashboard/transcribe" className="link-u">Try again</Link></div>}
      {t.status === "completed" && (
        <div className="grid gap-5 lg:grid-cols-3">
          <section className="card p-6 lg:col-span-2">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><p className="eyebrow">Transcript</p>
              <div className="flex flex-wrap gap-2">{["txt", "srt", "vtt", "json"].map((f) => <a key={f} href={`/api/transcripts/${t.id}/export?format=${f}`} className="btn btn-light btn-sm">{f}</a>)}</div></div>
            {segs.length ? <ol className="space-y-4">{segs.map((s, i) => (
              <li key={i} className="grid grid-cols-[3.5rem_1fr] gap-4"><span className="mono pt-1 text-xs text-neutral-500">{clock(s.start)}</span>
                <p className="text-[1.05rem] leading-relaxed">{s.speaker && <strong className={`mr-2 ${colors[Math.max(0, speakers.indexOf(s.speaker)) % colors.length]}`}>{s.speaker}:</strong>}{s.text}</p></li>))}</ol>
              : <p className="text-neutral-600">No intelligible speech was detected in this recording.</p>}
          </section>
          <aside className="grid content-start gap-5">
            <div className="card p-6"><p className="eyebrow">Detected</p><dl className="mt-4 space-y-3"><div><dt className="text-sm text-neutral-500">Language</dt><dd className="text-lg font-medium">{t.language ?? "—"}</dd></div><div><dt className="text-sm text-neutral-500">Accent</dt><dd className="text-lg font-medium">{t.accent ?? "—"}</dd></div><div><dt className="text-sm text-neutral-500">Sentiment</dt><dd className="text-lg font-medium capitalize">{t.sentiment ?? "—"}</dd></div></dl></div>
            {t.summary && <div className="card p-6"><p className="eyebrow">Summary</p><p className="mt-3 leading-relaxed">{t.summary}</p><p className="mt-3 text-xs text-neutral-500">AI-generated — review before relying on it.</p></div>}
            {(t.topics as string[])?.length > 0 && <div className="card p-6"><p className="eyebrow">Topics</p><div className="mt-3 flex flex-wrap gap-2">{(t.topics as string[]).map((x) => <span key={x} className="rounded-full bg-quartz/20 px-3 py-1 text-sm">{x}</span>)}</div></div>}
          </aside>
        </div>
      )}
    </>
  );
}
