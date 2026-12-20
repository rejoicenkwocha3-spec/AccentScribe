import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SOLUTIONS } from "@/lib/pages";
import { SolutionPage } from "@/components/templates";

export const dynamicParams = false;
export const generateStaticParams = () => SOLUTIONS.map((s) => ({ slug: s.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const s = SOLUTIONS.find((x) => x.slug === slug); return { title: s?.title.replace(/\.$/, ""), description: s?.sub };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const s = SOLUTIONS.find((x) => x.slug === slug); if (!s) notFound(); return <SolutionPage s={s} />;
}
