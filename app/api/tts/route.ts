import { NextResponse } from "next/server";
import { z } from "zod";
import { randomUUID } from "node:crypto";
import { createClient } from "@/lib/supabase/server";
import { getAccount } from "@/lib/usage";
import { synthesize, GeminiError, TTS_VOICES } from "@/lib/gemini";
import { pcmToWav } from "@/lib/audio";
import { MAX_TTS_CHARS } from "@/lib/plans";

export const runtime = "nodejs";
export const maxDuration = 120;

const Body = z.object({ text: z.string().trim().min(1).max(MAX_TTS_CHARS), voice: z.enum(TTS_VOICES) });

export async function POST(req: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: `Enter 1–${MAX_TTS_CHARS} characters and choose a voice.` }, { status: 400 });
  const { text, voice } = parsed.data;

  const account = await getAccount(supabase, user.id);
  if (text.length > account.charsLeft) return NextResponse.json({ error: `You have ${Math.floor(account.charsLeft).toLocaleString()} characters left this period. Upgrade on the Billing page.` }, { status: 402 });

  try {
    const wav = pcmToWav(await synthesize(text, voice));
    const path = `${user.id}/tts-${randomUUID()}.wav`;
    const up = await supabase.storage.from("speech").upload(path, wav, { contentType: "audio/wav" });
    if (up.error) return NextResponse.json({ error: "Could not store the audio." }, { status: 500 });
    const { data: row, error } = await supabase.from("tts_generations").insert({ user_id: user.id, input_text: text, voice, file_path: path, characters: text.length }).select("id").single();
    if (error || !row) return NextResponse.json({ error: "Could not save the generation. Has the database migration been applied?" }, { status: 500 });
    await supabase.from("usage_events").insert({ user_id: user.id, kind: "tts_chars", amount: text.length, ref_id: row.id });
    const { data: signed } = await supabase.storage.from("speech").createSignedUrl(path, 3600);
    return NextResponse.json({ id: row.id, url: signed?.signedUrl });
  } catch (e) {
    return NextResponse.json({ error: e instanceof GeminiError ? e.message : "Speech generation failed." }, { status: e instanceof GeminiError ? e.status : 500 });
  }
}
