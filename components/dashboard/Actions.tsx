"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export function DeleteButton({ table, id, filePath, bucket, redirectTo, label = "Delete" }: { table: "transcripts" | "tts_generations"; id: string; filePath: string; bucket: "audio" | "speech"; redirectTo?: string; label?: string }) {
  const router = useRouter(); const [busy, setBusy] = useState(false); const [err, setErr] = useState<string | null>(null);
  async function del() {
    if (!confirm("Delete this permanently? This cannot be undone.")) return;
    setBusy(true); setErr(null); const s = createClient();
    const { error } = await s.from(table).delete().eq("id", id);
    if (error) { setErr(error.message); setBusy(false); return; }
    await s.storage.from(bucket).remove([filePath]);
    if (redirectTo) router.push(redirectTo); router.refresh();
  }
  return <><button onClick={del} disabled={busy} className="btn btn-light btn-sm text-clay">{busy ? "Deleting…" : label}</button>{err && <span role="alert" className="text-sm text-clay">{err}</span>}</>;
}
