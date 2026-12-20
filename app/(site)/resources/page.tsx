import Link from "next/link";
import type { Metadata } from "next";
import { PageHero, SectionHead, CtaBand } from "@/components/ui";
export const metadata: Metadata = { title: "Resources" };
const R = [["Blog", "/blog", "Announcements, guides and research notes."], ["Docs", "/docs", "How uploads, limits, exports and usage work."], ["Customer stories", "/customers", "How teams use AccentScribe."], ["Webinars", "/webinars", "Live sessions and recordings."], ["Events", "/events", "Where to meet the team."], ["Partners", "/partners", "Work with us."], ["Marketplace", "/marketplace", "Integrations and connectors."], ["Startup program", "/startup-program", "Support for early-stage teams."], ["Changelog", "/changelog", "What shipped and when."], ["System status", "/status", "Live service health."]];
export default function Page() {
  return (<>
    <PageHero tone="purple" title="Resources" sub="Everything you need to get the most out of AccentScribe." cta={false} />
    <section className="wrap py-20"><SectionHead title="Learn and connect" /><div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {R.map(([t, h, d]) => <Link key={t} href={h} className="card group p-8 transition hover:-translate-y-1 hover:shadow-xl"><h3 className="display h-md group-hover:underline underline-offset-4">{t}</h3><p className="mt-3 text-neutral-600">{d}</p></Link>)}</div></section>
    <CtaBand /></>);
}
