import Link from "next/link";
import type { Metadata } from "next";
import { PageHero, CtaBand } from "@/components/ui";
export const metadata: Metadata = { title: "Customer stories" };
export default function Page() {
  return (<>
    <PageHero tone="umber" title="Customer stories" sub="AccentScribe is new, so we don’t have case studies to share yet — and we won’t invent them." cta={false} />
    <section className="wrap py-24"><div className="card mx-auto max-w-3xl p-10 text-center">
      <h2 className="display h-lg">Be one of the first</h2>
      <p className="mt-5 text-lg text-neutral-600">Early customers shape the product and are first in line to be featured. If AccentScribe helps your team, we’d love to tell your story, with your approval.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3"><Link href="/signup" className="btn btn-quartz">Get started</Link><Link href="/contact-us" className="btn btn-light">Share your story</Link></div>
    </div></section>
    <CtaBand /></>);
}
