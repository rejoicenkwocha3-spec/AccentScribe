import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { ContactForm } from "@/components/ContactForm";
export const metadata: Metadata = { title: "Webinars" };
export default function Page() {
  return (<>
    <PageHero tone="purple" title="Webinars" sub="We haven’t scheduled webinars yet. Subscribe in the footer to be told when we do." cta={false} />
    <section className="wrap -mt-6 relative z-10 pb-24"><ContactForm defaultType="Product question" heading="Get in touch" /></section></>);
}
