import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { getAccount } from "@/lib/usage";
import { PLANS } from "@/lib/plans";
import { PageTitle, Meter, StatusPill } from "@/components/dashboard/bits";

export const metadata = { title: "Overview" };

export default async function Page() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const acc = await getAccount(supabase, user!.id);
  const plan = PLANS[acc.plan];
  const { data: recent } = await supabase.from("transcripts").select("id,title,status,duration_seconds,created_at,language").order("created_at", { ascending: false }).limit(5);
  const since = new Date(Date.now() - 13 * 86400_000); since.setHours(0, 0, 0, 0);
  const { data: ev } = await supabase.from("usage_events").select("kind,amount,created_at").eq("kind", "stt_seconds").gte("created_at", since.toISOString());
  const days = Array.from({ length: 14 }, (_, i) => { const d = new Date(since.getTime() + i * 86400_000); return { key: d.toDateString(), label: d.toLocaleDateString(undefined, { day: "numeric", month: "short" }), v: 0 }; });
  for (const e of ev ?? []) { const d = days.find((x) => x.key === new Date(e.created_at).toDateString()); if (d) d.v += Number(e.amount) / 60; }
  const max = Math.max(1, ...days.map((d) => d.v));

  const notices: { tone: string; text: string; href?: string; cta?: string }[] = [];
  if (acc.minutesLeft < plan.minutes * 0.1) notices.push({ tone: "bg-clay/10", text: `You have ${acc.minutesLeft.toFixed(1)} transcription minutes left this period.`, href: "/dashboard/billing", cta: "Upgrade" });
  if (acc.plan === "free") notices.push({ tone: "bg-quartz/15", text: "You’re on the Free plan. Upgrade for more minutes, keyterms and priority support.", href: "/dashboard/billing", cta: "See plans" });

  return (
    <>
      <PageTitle title={`Welcome${user?.user_metadata?.full_name ? `, ${String(user.user_metadata.full_name).split(" ")[0]}` : ""}`} sub="Here’s where things stand." action={<Link href="/dashboard/transcribe" className="btn btn-quartz">New transcription</Link>} />
      {notices.map((n) => <div key={n.text} className={`mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl px-5 py-4 ${n.tone}`} role="status"><p>{n.text}</p>{n.href && <Link href={n.href} className="btn btn-dark btn-sm">{n.cta}</Link>}</div>)}
      <div className="grid gap-5 md:grid-cols-2">
        <Meter label="Transcription" used={acc.usedSeconds / 60} total={plan.minutes} unit="min" />
        <Meter label="Text-to-speech" used={acc.usedChars} total={plan.characters} unit="chars" />
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-5">
        <section className="card p-6 lg:col-span-3"><p className="eyebrow">Transcription minutes · last 14 days</p>
          <div className="mt-6 flex h-44 items-end gap-2" role="img" aria-label="Daily transcription minutes">
            {days.map((d) => <div key={d.key} className="group flex flex-1 flex-col items-center justify-end gap-2"><div title={`${d.label}: ${d.v.toFixed(1)} min`} className="w-full rounded-t-md bg-led/80 transition group-hover:bg-quartz" style={{ height: `${Math.max(3, (d.v / max) * 100)}%` }} /><span className="mono hidden text-[0.55rem] text-neutral-500 sm:block">{d.label.split(" ")[0]}</span></div>)}
          </div></section>
        <section className="card p-6 lg:col-span-2"><div className="flex items-center justify-between"><p className="eyebrow">Recent transcripts</p><Link href="/dashboard/transcripts" className="link-u text-sm">View all</Link></div>
          {recent?.length ? <ul className="mt-4 divide-y divide-black/5">{recent.map((t) => <li key={t.id}><Link href={`/dashboard/transcripts/${t.id}`} className="flex items-center justify-between gap-3 py-3 hover:text-led"><span className="truncate">{t.title}</span><StatusPill s={t.status} /></Link></li>)}</ul>
            : <div className="mt-6 text-neutral-600"><p>No transcripts yet.</p><Link href="/dashboard/transcribe" className="btn btn-light btn-sm mt-4">Upload your first file</Link></div>}</section>
      </div>
    </>
  );
}
