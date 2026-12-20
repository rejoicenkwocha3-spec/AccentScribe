import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { PageTitle } from "@/components/dashboard/bits";
import { SettingsForms } from "@/components/dashboard/SettingsForms";
export const metadata = { title: "Settings" };
export default async function Page() {
  const supabase = await createClient(); const { data: { user } } = await supabase.auth.getUser();
  return (<><PageTitle title="Settings" sub="Manage your account." /><SettingsForms name={(user?.user_metadata?.full_name as string) ?? ""} email={user?.email ?? ""} />
    <div className="card mt-5 p-6"><h2 className="display h-md">Delete account</h2><p className="mt-2 text-neutral-600">To permanently delete your account and all associated data, <Link href="/contact-us" className="link-u">contact us</Link> from your registered email. You can delete individual transcripts and audio at any time.</p></div></>);
}
