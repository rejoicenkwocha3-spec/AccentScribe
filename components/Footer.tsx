import Link from "next/link";
import { FOOTER } from "@/lib/site";
import { Logo } from "./Logo";
import { Newsletter } from "./Newsletter";

export function Footer() {
  return (
    <footer className="bg-limestone border-t border-black/10">
      <div className="wrap py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-6 display text-[2rem] max-w-xs">Get news and product updates</p>
            <div className="mt-5"><Newsletter /></div>
            <p className="mt-3 text-sm text-neutral-600">By subscribing, you agree to our <Link href="/privacy" className="link-u">Privacy Policy</Link>.</p>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:col-span-8 lg:grid-cols-5">
            {FOOTER.map((g) => (
              <div key={g.title}>
                <p className="eyebrow mb-4">{g.title}</p>
                <ul className="space-y-2.5">{g.links.map((l) => <li key={l.label}><Link href={l.href} className="text-[0.95rem] hover:text-led">{l.label}</Link></li>)}</ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-4 border-t border-black/10 pt-6 text-sm text-neutral-600 sm:flex-row sm:items-center sm:justify-between">
          <p>©{new Date().getFullYear()} AccentScribe</p>
          <div className="flex gap-6"><Link href="/terms" className="hover:text-ink">Terms</Link><Link href="/privacy" className="hover:text-ink">Privacy</Link><Link href="/contact-us" className="hover:text-ink">Contact</Link></div>
        </div>
      </div>
    </footer>
  );
}
