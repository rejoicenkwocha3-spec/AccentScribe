import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { POSTS } from "@/lib/blog";
export const metadata: Metadata = { title: "Blog" };
export default function Page() {
  return (
    <>
      <PageHero tone="umber" title="The AccentScribe blog" sub="Announcements, guides and notes on building with speech." cta={false} />
      <section className="wrap py-20"><div className="grid gap-5 md:grid-cols-2">
        {POSTS.map((p) => <Link key={p.slug} href={`/blog/${p.slug}`} className="card group p-8 transition hover:-translate-y-1 hover:shadow-xl"><p className="eyebrow">{p.category} · {p.date}</p><h2 className="display h-md mt-4 group-hover:underline underline-offset-4">{p.title}</h2><p className="mt-4 text-neutral-600">{p.excerpt}</p></Link>)}
      </div></section>
    </>
  );
}
