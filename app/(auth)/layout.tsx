import { Logo } from "@/components/Logo";
import Link from "next/link";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="hero-plum grain halftone relative flex min-h-screen flex-col overflow-hidden">
      <div className="wrap relative z-10 flex h-24 items-center justify-between"><Logo dark /><Link href="/" className="mono text-sm text-white/80 hover:text-white">← Back to site</Link></div>
      <main className="relative z-10 grid flex-1 place-items-center px-5 pb-16"><div className="w-full max-w-md rounded-[2rem] bg-white p-8 shadow-2xl md:p-10">{children}</div></main>
    </div>
  );
}
