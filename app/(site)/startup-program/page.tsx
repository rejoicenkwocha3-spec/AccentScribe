import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { ContactForm } from "@/components/ContactForm";
export const metadata: Metadata = { title: "Startup program" };
export default function Page() {
  return (<>
    <PageHero tone="orange" title="Startup program" sub="Early-stage team building with speech? Tell us about your project and we’ll see how we can support you." cta={false} />
    <section className="wrap -mt-6 relative z-10 pb-24"><ContactForm defaultType="Startup program" heading="Get in touch" /></section></>);
}
