import { createClient } from "@/lib/supabase/server";
import { getAccount } from "@/lib/usage";
import { PageTitle } from "@/components/dashboard/bits";
import { TtsForm } from "@/components/dashboard/TtsForm";
import { DeleteButton } from "@/components/dashboard/Actions";
export const metadata = { title: "Text-to-speech" };
export default async function Page() {
  const supabase = await createClient(); const { data: { user } } = await supabase.auth.getUser();
  const acc = await getAccount(supabase, user!.id);
  const { data: rows } = await supabase.from("tts_generations").select("*").order("created_at", { ascending: false }).limit(12);
  const items = await Promise.all((rows ?? []).map(async (r) => ({ ...r, url: (await supabase.storage.from("speech").createSignedUrl(r.file_path, 3600)).data?.signedUrl })));
  return (
    <>
      <PageTitle title="Text-to-speech" sub="Turn text into natural speech." />
      <TtsForm charsLeft={acc.charsLeft} />
      <h2 className="display h-md mb-5 mt-14">History</h2>
      {items.length ? <div className="grid gap-4 md:grid-cols-2">{items.map((r) => (
        <div key={r.id} className="card p-5"><p className="line-clamp-2">{r.input_text}</p><p className="mono mt-2 text-[0.7rem] text-neutral-500">{r.voice} · {r.characters.toLocaleString()} chars · {new Date(r.created_at).toLocaleString()}</p>
          {r.url && <audio controls src={r.url} className="mt-3 w-full" />}<div className="mt-3 flex gap-2">{r.url && <a href={r.url} download className="btn btn-light btn-sm">Download</a>}<DeleteButton table="tts_generations" id={r.id} filePath={r.file_path} bucket="speech" /></div></div>))}</div>
        : <p className="text-neutral-600">Nothing generated yet.</p>}
    </>
  );
}
