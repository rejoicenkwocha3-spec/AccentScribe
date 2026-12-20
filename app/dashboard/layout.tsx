import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getAccount } from "@/lib/usage";
import { PLANS } from "@/lib/plans";
import { Sidebar } from "@/components/dashboard/Sidebar";

export const metadata = { title: { default: "Workspace", template: "%s | AccentScribe" }, robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const account = await getAccount(supabase, user.id);
  return (
    <div className="min-h-screen lg:flex">
      <Sidebar name={(user.user_metadata?.full_name as string) ?? ""} email={user.email ?? ""} plan={PLANS[account.plan].name} />
      <main className="min-w-0 flex-1 px-4 py-8 md:px-10 md:py-12"><div className="mx-auto max-w-6xl">{children}</div></main>
    </div>
  );
}
