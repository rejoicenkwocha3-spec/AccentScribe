import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { getAccount } from "@/lib/usage";
import { PLANS, PAID_PLANS, PLAN_PERIOD } from "@/lib/plans";
import { PageTitle, Meter } from "@/components/dashboard/bits";
export const metadata = { title: "Billing" };
export default async function Page({ searchParams }: { searchParams: Promise<{ plan?: string; paid?: string }> }) {
  const { paid } = await searchParams;
  const supabase = await createClient(); const { data: { user } } = await supabase.auth.getUser();
  const acc = await getAccount(supabase, user!.id); const cur = PLANS[acc.plan];
  return (
    <>
      <PageTitle title="Billing" sub="Your plan, usage and upgrades." />
      {paid && <div className="mb-6 rounded-2xl bg-brass/40 p-5" role="status">Thanks! Your plan activates as soon as Stripe confirms the payment — usually within seconds. <Link href="/dashboard/billing" className="link-u">Refresh status</Link></div>}
      <div className="card mb-5 flex flex-wrap items-center justify-between gap-4 p-6">
        <div><p className="eyebrow">Current plan</p><p className="display h-lg mt-1">{cur.name}</p>
          <p className="mt-1 text-neutral-600">{acc.plan === "free" ? "Allowance resets monthly." : `Active until ${acc.periodEnd?.toLocaleDateString()}.`}</p></div>
        {acc.plan === "free" && <span className="mono rounded-full bg-black/5 px-4 py-2 text-xs">$0</span>}
      </div>
      <div className="grid gap-5 md:grid-cols-2"><Meter label="Transcription" used={acc.usedSeconds / 60} total={cur.minutes} unit="min" /><Meter label="Text-to-speech" used={acc.usedChars} total={cur.characters} unit="chars" /></div>
      <h2 className="display h-md mb-5 mt-14">Plans</h2>
      <div className="grid gap-5 lg:grid-cols-3">{PAID_PLANS.map((id) => { const p = PLANS[id]; const isCur = acc.plan === id; return (
        <div key={id} className={`card flex flex-col p-6 ${isCur ? "ring-2 ring-quartz" : ""}`}><h3 className="display h-md">{p.name}</h3><p className="display mt-3 text-[3rem]">${p.price}<span className="mono ml-2 text-xs font-normal text-neutral-500">/ {PLAN_PERIOD}</span></p>
          <ul className="mt-4 flex-1 space-y-1.5 text-sm">{p.features.map((f) => <li key={f}>✓ {f}</li>)}</ul>
          {isCur ? <span className="btn btn-light mt-6 cursor-default">Current plan</span> : <Link href={`/api/checkout?plan=${id}`} className="btn btn-dark mt-6">{acc.plan === "free" ? "Upgrade" : "Switch"} to {p.name}</Link>}</div>); })}</div>
      <p className="mt-6 text-sm text-neutral-500">Payments are processed by Stripe. Plans are activated only after Stripe confirms payment to our server. To cancel or change billing details, <Link href="/contact-us" className="link-u">contact us</Link>.</p>
    </>
  );
}
