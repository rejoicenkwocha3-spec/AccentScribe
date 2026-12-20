import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
export const metadata: Metadata = { title: "System status" };
export const dynamic = "force-dynamic";

async function check(name: string, fn: () => Promise<boolean>) { let ok = false; try { ok = await fn(); } catch {} return { name, ok }; }
export default async function Page() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const rows = await Promise.all([
    check("Authentication & database", async () => !!url && !!key && (await fetch(`${url}/auth/v1/health`, { headers: { apikey: key }, signal: AbortSignal.timeout(5000) })).ok),
    check("AI processing configured", async () => !!process.env.GEMINI_API_KEY),
    check("Payment confirmation configured", async () => !!process.env.STRIPE_WEBHOOK_SECRET && !!process.env.SUPABASE_SERVICE_ROLE_KEY),
  ]);
  const all = rows.every((r) => r.ok);
  return (<><PageHero tone={all ? "glass" : "umber"} title={all ? "All systems operational" : "Some systems need attention"} sub="Live checks, run each time you load this page." cta={false} />
    <section className="wrap py-20"><div className="mx-auto max-w-3xl overflow-hidden rounded-3xl border border-black/10 bg-white">
      {rows.map((r) => <div key={r.name} className="flex items-center justify-between border-b border-black/10 px-6 py-5 last:border-0"><span className="text-lg">{r.name}</span><span className={`mono rounded-full px-3 py-1 text-[0.7rem] ${r.ok ? "bg-phosphor/30" : "bg-clay/20"}`}>{r.ok ? "OK" : "Not available"}</span></div>)}</div></section></>);
}
