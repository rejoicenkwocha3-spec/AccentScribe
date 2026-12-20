import type { SupabaseClient } from "@supabase/supabase-js";
import { PLANS, PERIOD_DAYS, type PlanId } from "./plans";

export interface Account {
  plan: PlanId; status: string; periodStart: Date; periodEnd: Date | null;
  usedSeconds: number; usedChars: number; minutesLeft: number; charsLeft: number;
}

/** Effective plan: a paid plan whose period has lapsed falls back to Free until renewed. */
export async function getAccount(supabase: SupabaseClient, userId: string): Promise<Account> {
  const { data: sub } = await supabase.from("subscriptions").select("*").eq("user_id", userId).maybeSingle();
  const now = new Date();
  let plan: PlanId = "free";
  let periodStart = new Date(now.getFullYear(), now.getMonth(), 1);
  let periodEnd: Date | null = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  if (sub && sub.plan !== "free" && sub.status === "active" && sub.current_period_end && new Date(sub.current_period_end) > now) {
    plan = sub.plan as PlanId;
    periodEnd = new Date(sub.current_period_end);
    periodStart = new Date(periodEnd.getTime() - PERIOD_DAYS * 86400_000);
  }
  const { data: events } = await supabase.from("usage_events").select("kind, amount").eq("user_id", userId).gte("created_at", periodStart.toISOString());
  let usedSeconds = 0, usedChars = 0;
  for (const e of events ?? []) { if (e.kind === "stt_seconds") usedSeconds += Number(e.amount); else usedChars += Number(e.amount); }
  const p = PLANS[plan];
  return {
    plan, status: sub?.status ?? "active", periodStart, periodEnd, usedSeconds, usedChars,
    minutesLeft: Math.max(0, p.minutes - usedSeconds / 60), charsLeft: Math.max(0, p.characters - usedChars),
  };
}
