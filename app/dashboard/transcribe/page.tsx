import { createClient } from "@/lib/supabase/server";
import { getAccount } from "@/lib/usage";
import { PageTitle } from "@/components/dashboard/bits";
import { TranscribeForm } from "@/components/dashboard/TranscribeForm";
export const metadata = { title: "Transcribe" };
export default async function Page() {
  const supabase = await createClient(); const { data: { user } } = await supabase.auth.getUser();
  const acc = await getAccount(supabase, user!.id);
  return (<><PageTitle title="Transcribe" sub="Upload a recording and we’ll turn it into text." /><TranscribeForm minutesLeft={acc.minutesLeft} /></>);
}
