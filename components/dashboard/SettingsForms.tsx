"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function SettingsForms({ name, email }: { name: string; email: string }) {
  const router = useRouter(); const [msg, setMsg] = useState<{ k: string; ok: boolean; t: string } | null>(null);
  async function profile(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const full = String(new FormData(e.currentTarget).get("name")).trim(); const s = createClient();
    const { data: { user } } = await s.auth.getUser(); if (!user) return;
    const [a, b] = await Promise.all([s.auth.updateUser({ data: { full_name: full } }), s.from("profiles").update({ full_name: full }).eq("id", user.id)]);
    const error = a.error ?? b.error; setMsg({ k: "profile", ok: !error, t: error ? error.message : "Profile updated." }); router.refresh();
  }
  async function password(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const form = e.currentTarget; const pw = String(new FormData(form).get("password"));
    if (pw.length < 8) return setMsg({ k: "pw", ok: false, t: "Password must be at least 8 characters." });
    const { error } = await createClient().auth.updateUser({ password: pw }); setMsg({ k: "pw", ok: !error, t: error ? error.message : "Password changed." }); if (!error) form.reset();
  }
  const note = (k: string) => msg?.k === k && <p role="status" className={`text-sm ${msg.ok ? "text-green-700" : "text-clay"}`}>{msg.t}</p>;
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <form onSubmit={profile} className="card grid content-start gap-4 p-6"><h2 className="display h-md">Profile</h2>
        <label className="grid gap-1.5"><span className="eyebrow">Full name</span><input name="name" defaultValue={name} required className="field" /></label>
        <label className="grid gap-1.5"><span className="eyebrow">Email</span><input value={email} disabled className="field opacity-60" readOnly /></label>{note("profile")}<button className="btn btn-dark justify-self-start">Save</button></form>
      <form onSubmit={password} className="card grid content-start gap-4 p-6"><h2 className="display h-md">Change password</h2>
        <input name="password" type="password" minLength={8} required placeholder="New password (8+ characters)" aria-label="New password" autoComplete="new-password" className="field" />{note("pw")}<button className="btn btn-dark justify-self-start">Update password</button></form>
    </div>
  );
}
