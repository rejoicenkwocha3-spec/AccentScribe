import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { ContactForm } from "@/components/ContactForm";
export const metadata: Metadata = { title: "Events" };
export default function Page() {
  return (<>
    <PageHero tone="glass" title="Events" sub="No public events are scheduled right now. Subscribe to our newsletter in the footer and we’ll announce them first." cta={false} />
    <section className="wrap -mt-6 relative z-10 pb-24"><ContactForm defaultType="Product question" heading="Get in touch" /></section></>);
}
