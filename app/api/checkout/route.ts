import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { PLANS, PAID_PLANS, type PlanId } from "@/lib/plans";

// Sends a signed-in user to the Stripe Payment Link, tagged with their user id so the verified
// webhook can attribute the payment. Redirecting does NOT activate anything — only the webhook does.
export async function GET(req: NextRequest) {
  const plan = req.nextUrl.searchParams.get("plan") as PlanId;
  if (!PAID_PLANS.includes(plan)) return NextResponse.redirect(new URL("/pricing", req.url));
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.redirect(new URL(`/login?next=${encodeURIComponent(`/api/checkout?plan=${plan}`)}`, req.url));
  const url = new URL(PLANS[plan].link!);
  url.searchParams.set("client_reference_id", user.id);
  if (user.email) url.searchParams.set("prefilled_email", user.email);
  return NextResponse.redirect(url);
}
