import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: Request) {
  const parsed = z.object({ email: z.string().trim().email().max(200) }).safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  const supabase = await createClient();
  const { error } = await supabase.from("newsletter_subscribers").insert({ email: parsed.data.email.toLowerCase() });
  if (error && error.code !== "23505") return NextResponse.json({ error: "Could not subscribe right now." }, { status: 500 });
  return NextResponse.json({ ok: true });
}
