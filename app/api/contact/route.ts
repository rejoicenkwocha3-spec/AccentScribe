import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const Body = z.object({
  first_name: z.string().trim().min(1).max(80), last_name: z.string().trim().min(1).max(80), email: z.string().trim().email().max(200),
  phone: z.string().max(40).optional(), job_title: z.string().trim().min(1).max(100), company: z.string().trim().min(1).max(120),
  request_type: z.string().trim().min(1).max(80), message: z.string().max(3000).optional(), website: z.string().max(0).optional(), // honeypot
});

export async function POST(req: Request) {
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Please complete all required fields with valid values." }, { status: 400 });
  const { website: _hp, ...row } = parsed.data;
  const supabase = await createClient();
  const { error } = await supabase.from("contact_requests").insert(row);
  if (error) return NextResponse.json({ error: "We couldn't save your request right now. Please try again shortly." }, { status: 500 });
  return NextResponse.json({ ok: true });
}
