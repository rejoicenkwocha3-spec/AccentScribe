import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { ContactForm } from "@/components/ContactForm";
export const metadata: Metadata = { title: "Contact us" };
export default async function Page({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const { type } = await searchParams;
  return (<>
    <PageHero tone="orange" title="Speak with a voice AI expert" sub="Get help with speech-to-text, text-to-speech and audio workflows." cta={false} />
    <section className="wrap -mt-6 relative z-10 pb-24"><ContactForm defaultType={type} heading="See AccentScribe in action" /></section></>);
}
