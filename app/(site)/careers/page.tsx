import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { ContactForm } from "@/components/ContactForm";
export const metadata: Metadata = { title: "Careers" };
export default function Page() {
  return (<>
    <PageHero tone="purple" title="Careers" sub="We have no open roles at the moment. If you’re passionate about speech, accessibility and language, introduce yourself." cta={false} />
    <section className="wrap -mt-6 relative z-10 pb-24"><ContactForm defaultType="Something else" heading="Introduce yourself" /></section></>);
}
