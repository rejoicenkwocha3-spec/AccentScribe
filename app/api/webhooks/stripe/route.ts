import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import { verifyStripeSignature } from "@/lib/stripe";
import { PLAN_BY_AMOUNT, PERIOD_DAYS } from "@/lib/plans";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) return NextResponse.json({ error: "Webhook not configured" }, { status: 503 });
  const raw = await req.text();
  if (!verifyStripeSignature(raw, req.headers.get("stripe-signature"), secret)) return NextResponse.json({ error: "Invalid signature" }, { status: 400 });

  const event = JSON.parse(raw);
  const db = createServiceClient();
  const seen = await db.from("payment_events").insert({ stripe_event_id: event.id, type: event.type, payload: event.data?.object ?? null });
  if (seen.error?.code === "23505") return NextResponse.json({ received: true, duplicate: true });

  const obj = event.data?.object ?? {};
  const periodEnd = new Date(Date.now() + PERIOD_DAYS * 86400_000).toISOString();

  if (event.type === "checkout.session.completed" && obj.payment_status === "paid") {
    const userId: string | undefined = obj.client_reference_id;
    const plan = PLAN_BY_AMOUNT[obj.amount_subtotal ?? obj.amount_total];
    if (userId && plan) {
      await db.from("subscriptions").upsert({
        user_id: userId, plan, status: "active", current_period_start: new Date().toISOString(), current_period_end: periodEnd,
        stripe_customer_id: obj.customer ?? null, stripe_subscription_id: obj.subscription ?? null, updated_at: new Date().toISOString(),
      });
      await db.from("payment_events").update({ user_id: userId }).eq("stripe_event_id", event.id);
    }
  } else if (event.type === "invoice.paid" && obj.customer) {
    await db.from("subscriptions").update({ status: "active", current_period_end: periodEnd, updated_at: new Date().toISOString() }).eq("stripe_customer_id", obj.customer);
  } else if (event.type === "customer.subscription.deleted" && obj.id) {
    await db.from("subscriptions").update({ status: "canceled", updated_at: new Date().toISOString() }).eq("stripe_subscription_id", obj.id);
  }
  return NextResponse.json({ received: true });
}
