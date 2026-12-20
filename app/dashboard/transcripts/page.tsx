import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { PageTitle, StatusPill } from "@/components/dashboard/bits";
import { clock } from "@/lib/formats";
export const metadata = { title: "Transcripts" };
export default async function Page({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams; const supabase = await createClient();
  let query = supabase.from("transcripts").select("id,title,status,language,accent,duration_seconds,created_at").order("created_at", { ascending: false }).limit(100);
  if (q) query = query.ilike("title", `%${q.replace(/[%,]/g, "")}%`);
  const { data } = await query;
  return (
    <>
      <PageTitle title="Transcripts" action={<Link href="/dashboard/transcribe" className="btn btn-quartz">New transcription</Link>} />
      <form className="mb-6"><input name="q" defaultValue={q} placeholder="Search by title…" aria-label="Search transcripts" className="field max-w-md" /></form>
      {data?.length ? (
        <div className="card overflow-x-auto"><table className="w-full min-w-[36rem] text-left"><thead><tr className="border-b border-black/10">{["Title", "Language", "Length", "Status", "Created"].map((h) => <th key={h} className="mono px-5 py-4 text-[0.7rem] font-medium">{h}</th>)}</tr></thead>
          <tbody>{data.map((t) => <tr key={t.id} className="border-b border-black/5 last:border-0 hover:bg-black/[.02]">
            <td className="px-5 py-4"><Link href={`/dashboard/transcripts/${t.id}`} className="font-medium hover:text-led">{t.title}</Link></td>
            <td className="px-5 py-4 text-neutral-600">{t.language ?? "—"}{t.accent && t.accent !== "unspecified" ? ` · ${t.accent}` : ""}</td>
            <td className="px-5 py-4 text-neutral-600">{t.duration_seconds ? clock(Number(t.duration_seconds)) : "—"}</td>
            <td className="px-5 py-4"><StatusPill s={t.status} /></td><td className="px-5 py-4 text-neutral-600">{new Date(t.created_at).toLocaleDateString()}</td></tr>)}</tbody></table></div>
      ) : <div className="card p-10 text-center"><p className="text-lg text-neutral-600">{q ? "No transcripts match your search." : "No transcripts yet."}</p>{!q && <Link href="/dashboard/transcribe" className="btn btn-quartz mt-6">Upload your first file</Link>}</div>}
    </>
  );
}
