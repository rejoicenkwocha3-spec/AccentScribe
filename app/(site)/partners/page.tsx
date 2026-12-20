import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { ContactForm } from "@/components/ContactForm";
export const metadata: Metadata = { title: "Partners" };
export default function Page() {
  return (<>
    <PageHero tone="plum" title="Work with AccentScribe" sub="We’re building partnerships with agencies, platforms and speech communities." cta={false} />
    <section className="wrap -mt-6 relative z-10 pb-24"><ContactForm defaultType="Product question" heading="Get in touch" /></section></>);
}
