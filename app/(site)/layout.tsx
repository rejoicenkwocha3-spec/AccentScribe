import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="bg-vinyl text-white">
        <div className="wrap flex min-h-10 items-center justify-center gap-3 py-2 text-center text-[0.8rem]">
          <span className="mono hidden xs:inline">New</span>
          <span>AccentScribe is live — create a free account and transcribe your first 10 minutes on us.</span>
          <Link href="/signup" className="mono underline underline-offset-4 whitespace-nowrap">Get started</Link>
        </div>
      </div>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}
