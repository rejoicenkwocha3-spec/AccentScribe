import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PRODUCTS } from "@/lib/pages";
import { ProductPage } from "@/components/templates";

export const dynamicParams = false;
export const generateStaticParams = () => PRODUCTS.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const p = PRODUCTS.find((x) => x.slug === slug); return { title: p?.title.replace(/\.$/, ""), description: p?.sub };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const p = PRODUCTS.find((x) => x.slug === slug); if (!p) notFound(); return <ProductPage p={p} />;
}
