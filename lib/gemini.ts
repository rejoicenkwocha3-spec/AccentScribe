import { z } from "zod";
import type { Segment } from "./formats";

const BASE = "https://generativelanguage.googleapis.com/v1beta/models";
export class GeminiError extends Error {
  status: number;
  constructor(msg: string, status = 502) { super(msg); this.status = status; }
}

function key() {
  const k = process.env.GEMINI_API_KEY;
  if (!k) throw new GeminiError("AI processing is not configured on this server (GEMINI_API_KEY missing).", 503);
  return k;
}
async function call(model: string, body: unknown): Promise<any> {
  const res = await fetch(`${BASE}/${model}:generateContent`, {
    method: "POST", headers: { "content-type": "application/json", "x-goog-api-key": key() }, body: JSON.stringify(body),
  });
  const json: any = await res.json().catch(() => ({}));
  if (!res.ok) throw new GeminiError(json?.error?.message ?? `Gemini request failed (${res.status})`, res.status === 429 ? 429 : 502);
  return json;
}

export const TranscriptSchema = z.object({
  language: z.string().default("unknown"),
  accent: z.string().default("unspecified"),
  speakers: z.array(z.string()).default([]),
  segments: z.array(z.object({ start: z.number(), end: z.number(), speaker: z.string().default(""), text: z.string() })).min(0),
  summary: z.string().default(""),
  topics: z.array(z.string()).default([]),
  sentiment: z.enum(["positive", "neutral", "negative", "mixed"]).default("neutral"),
});
export type TranscriptResult = z.infer<typeof TranscriptSchema>;

export interface TranscribeOptions { diarize: boolean; intelligence: boolean; language?: string; keyterms: string[]; accentHint?: string }

const responseSchema = {
  type: "OBJECT",
  properties: {
    language: { type: "STRING" }, accent: { type: "STRING" },
    speakers: { type: "ARRAY", items: { type: "STRING" } },
    segments: { type: "ARRAY", items: { type: "OBJECT", properties: { start: { type: "NUMBER" }, end: { type: "NUMBER" }, speaker: { type: "STRING" }, text: { type: "STRING" } }, required: ["start", "end", "speaker", "text"] } },
    summary: { type: "STRING" }, topics: { type: "ARRAY", items: { type: "STRING" } },
    sentiment: { type: "STRING", enum: ["positive", "neutral", "negative", "mixed"] },
  },
  required: ["language", "accent", "speakers", "segments", "summary", "topics", "sentiment"],
};

export function buildPrompt(o: TranscribeOptions): string {
  return [
    "You are a professional transcriptionist. Transcribe the audio verbatim, preserving the speaker's actual words; do not translate, paraphrase or 'correct' accented or non-standard pronunciation into different words.",
    "Add punctuation and capitalisation. Segment into natural utterances; every segment has start/end times in seconds from the start of the audio.",
    o.diarize ? "Label speakers consistently as 'Speaker 1', 'Speaker 2', … and list them in `speakers`." : "Use an empty string for `speaker` and an empty `speakers` list.",
    o.language && o.language !== "auto" ? `The spoken language is ${o.language}.` : "Detect the spoken language and put its English name in `language`.",
    o.accentHint ? `The speakers are expected to have this accent/regional variety: ${o.accentHint}. Use it to resolve ambiguous sounds.` : "",
    "In `accent`, describe the dominant accent/regional variety you hear in a few words (for example 'Nigerian English', 'Scottish English', 'Latin American Spanish'); use 'unspecified' if unclear.",
    o.keyterms.length ? `Spell these terms exactly as written when they occur: ${o.keyterms.join(", ")}.` : "",
    o.intelligence ? "Provide a 2-4 sentence `summary`, up to 6 short `topics`, and overall `sentiment`." : "Leave `summary` empty, `topics` empty and `sentiment` as 'neutral'.",
    "If the audio contains no intelligible speech, return an empty `segments` array.",
  ].filter(Boolean).join("\n");
}

export async function transcribeAudio(audio: Buffer, mimeType: string, opts: TranscribeOptions): Promise<TranscriptResult> {
  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  const json = await call(model, {
    contents: [{ role: "user", parts: [{ text: buildPrompt(opts) }, { inline_data: { mime_type: mimeType, data: audio.toString("base64") } }] }],
    generationConfig: { temperature: 0, responseMimeType: "application/json", responseSchema },
  });
  const text = json?.candidates?.[0]?.content?.parts?.map((p: any) => p.text ?? "").join("") ?? "";
  if (!text) throw new GeminiError(json?.promptFeedback?.blockReason ? "The audio could not be processed (blocked by the model)." : "The model returned no transcript.");
  let parsed: unknown;
  try { parsed = JSON.parse(text); } catch { throw new GeminiError("The model returned malformed output. Please retry."); }
  const r = TranscriptSchema.safeParse(parsed);
  if (!r.success) throw new GeminiError("The model returned an unexpected format. Please retry.");
  const segments: Segment[] = r.data.segments.map((s) => ({ ...s, end: Math.max(s.end, s.start) })).sort((a, b) => a.start - b.start);
  return { ...r.data, segments };
}

export const TTS_VOICES = ["Kore", "Puck", "Charon", "Fenrir", "Aoede", "Zephyr", "Leda", "Orus", "Callirrhoe", "Algenib", "Sulafat", "Achird"] as const;

/** Returns raw 24 kHz 16-bit mono PCM. */
export async function synthesize(text: string, voice: string): Promise<Buffer> {
  const model = process.env.GEMINI_TTS_MODEL || "gemini-2.5-flash-preview-tts";
  const json = await call(model, {
    contents: [{ parts: [{ text }] }],
    generationConfig: { responseModalities: ["AUDIO"], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } } },
  });
  const data = json?.candidates?.[0]?.content?.parts?.find((p: any) => p.inlineData || p.inline_data);
  const b64 = data?.inlineData?.data ?? data?.inline_data?.data;
  if (!b64) throw new GeminiError("The model returned no audio.");
  return Buffer.from(b64, "base64");
}
