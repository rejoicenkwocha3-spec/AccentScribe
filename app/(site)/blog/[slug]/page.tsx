import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { POSTS } from "@/lib/blog";
import { PageHero, CtaBand } from "@/components/ui";

export const dynamicParams = false;
export const generateStaticParams = () => POSTS.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const p = POSTS.find((x) => x.slug === slug); return { title: p?.title, description: p?.excerpt };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const p = POSTS.find((x) => x.slug === slug); if (!p) notFound();
  return (
    <>
      <PageHero tone="umber" eyebrow={`${p.category} · ${p.date}`} title={p.title} cta={false} align="left" />
      <article className="wrap py-20"><div className="mx-auto max-w-3xl space-y-6 text-[1.2rem] leading-relaxed text-neutral-800">
        <p className="text-[1.5rem] leading-snug text-ink">{p.excerpt}</p>{p.body.map((t, i) => <p key={i}>{t}</p>)}
        <Link href="/blog" className="btn btn-light mt-6">← All articles</Link></div></article>
      <CtaBand />
    </>
  );
}
