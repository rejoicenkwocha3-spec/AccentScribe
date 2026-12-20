import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { getAccount } from "@/lib/usage";
import { transcribeAudio, GeminiError } from "@/lib/gemini";
import { audioDurationSeconds } from "@/lib/audio";
import { MAX_UPLOAD_BYTES } from "@/lib/plans";

export const runtime = "nodejs";
export const maxDuration = 300;

const Body = z.object({
  path: z.string().min(3).max(300),
  fileName: z.string().min(1).max(200),
  mimeType: z.string().min(3).max(100),
  language: z.string().max(40).default("auto"),
  accentHint: z.string().max(80).optional(),
  diarize: z.boolean().default(true),
  intelligence: z.boolean().default(true),
  keyterms: z.array(z.string().max(60)).max(50).default([]),
});

export async function POST(req: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Please sign in." }, { status: 401 });

  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  const b = parsed.data;
  if (!b.path.startsWith(`${user.id}/`) || b.path.includes("..")) return NextResponse.json({ error: "Invalid file path." }, { status: 400 });

  const account = await getAccount(supabase, user.id);
  if (account.minutesLeft <= 0) return NextResponse.json({ error: "You have used all transcription minutes for this period. Upgrade on the Billing page." }, { status: 402 });

  const { data: blob, error: dlErr } = await supabase.storage.from("audio").download(b.path);
  if (dlErr || !blob) return NextResponse.json({ error: "Uploaded file could not be found." }, { status: 404 });
  const buf = Buffer.from(await blob.arrayBuffer());
  if (buf.length > MAX_UPLOAD_BYTES) {
    await supabase.storage.from("audio").remove([b.path]);
    return NextResponse.json({ error: `File is larger than ${MAX_UPLOAD_BYTES / 1048576} MB.` }, { status: 413 });
  }

  const probed = await audioDurationSeconds(buf, b.mimeType);
  if (probed && probed > account.minutesLeft * 60) {
    return NextResponse.json({ error: `This file is ${(probed / 60).toFixed(1)} min but you have ${account.minutesLeft.toFixed(1)} min left this period.` }, { status: 402 });
  }

  const title = b.fileName.replace(/\.[^.]+$/, "").slice(0, 120);
  const { data: row, error: insErr } = await supabase.from("transcripts").insert({
    user_id: user.id, title, file_path: b.path, file_name: b.fileName, file_size: buf.length, mime_type: b.mimeType,
    duration_seconds: probed, status: "processing",
    options: { language: b.language, diarize: b.diarize, intelligence: b.intelligence, keyterms: b.keyterms, accentHint: b.accentHint ?? null },
  }).select("id").single();
  if (insErr || !row) return NextResponse.json({ error: "Could not create transcript record. Has the database migration been applied?" }, { status: 500 });

  try {
    const r = await transcribeAudio(buf, b.mimeType, { diarize: b.diarize, intelligence: b.intelligence, language: b.language, keyterms: b.keyterms, accentHint: b.accentHint });
    const lastEnd = r.segments.at(-1)?.end ?? 0;
    const seconds = probed ?? (lastEnd > 0 ? lastEnd : buf.length / 16000); // metadata → last timestamp → rough bitrate guess
    await supabase.from("transcripts").update({
      status: "completed", language: r.language, accent: r.accent, speakers: r.speakers, segments: r.segments,
      transcript_text: r.segments.map((s) => s.text).join(" "), summary: r.summary, topics: r.topics, sentiment: r.sentiment,
      duration_seconds: seconds,
    }).eq("id", row.id);
    await supabase.from("usage_events").insert({ user_id: user.id, kind: "stt_seconds", amount: Math.ceil(seconds), ref_id: row.id });
    return NextResponse.json({ id: row.id });
  } catch (e) {
    const msg = e instanceof GeminiError ? e.message : "Transcription failed unexpectedly.";
    await supabase.from("transcripts").update({ status: "failed", error: msg }).eq("id", row.id);
    return NextResponse.json({ error: msg, id: row.id }, { status: e instanceof GeminiError ? e.status : 500 });
  }
}
