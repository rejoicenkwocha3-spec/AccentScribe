import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { toSrt, toTxt, toVtt, type Segment } from "@/lib/formats";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const format = req.nextUrl.searchParams.get("format") ?? "txt";
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { data: t } = await supabase.from("transcripts").select("*").eq("id", id).eq("user_id", user.id).maybeSingle();
  if (!t || t.status !== "completed") return NextResponse.json({ error: "Not found" }, { status: 404 });
  const segs = t.segments as Segment[];
  const base = (t.title as string).replace(/[^\w.-]+/g, "_");
  const map: Record<string, [string, string, string]> = {
    txt: [toTxt(segs), "text/plain", "txt"], srt: [toSrt(segs), "application/x-subrip", "srt"], vtt: [toVtt(segs), "text/vtt", "vtt"],
    json: [JSON.stringify({ title: t.title, language: t.language, accent: t.accent, duration_seconds: t.duration_seconds, speakers: t.speakers, summary: t.summary, topics: t.topics, sentiment: t.sentiment, segments: segs }, null, 2), "application/json", "json"],
  };
  const hit = map[format];
  if (!hit) return NextResponse.json({ error: "Unknown format" }, { status: 400 });
  return new NextResponse(hit[0], { headers: { "content-type": `${hit[1]}; charset=utf-8`, "content-disposition": `attachment; filename="${base}.${hit[2]}"` } });
}
