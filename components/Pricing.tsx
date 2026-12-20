import Link from "next/link";
import { PLANS, PAID_PLANS, PLAN_PERIOD } from "@/lib/plans";

export function PricingCards({ dark = false }: { dark?: boolean }) {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {PAID_PLANS.map((id) => {
        const p = PLANS[id]; const featured = id === "growth";
        return (
          <div key={id} className={`flex flex-col rounded-[2rem] p-8 ${featured ? "bg-vinyl text-white" : dark ? "bg-white/10 text-white border border-white/20" : "bg-white border border-[#e9e6e2]"}`}>
            <div className="flex items-center justify-between"><h3 className="display h-md">{p.name}</h3>{featured && <span className="mono rounded-full bg-quartz px-3 py-1 text-[0.65rem] text-vinyl">Popular</span>}</div>
            <p className={`mt-3 min-h-12 ${featured || dark ? "opacity-80" : "text-neutral-600"}`}>{p.blurb}</p>
            <p className="mt-8 flex items-baseline gap-2"><span className="display text-[4.2rem]">${p.price}</span><span className="mono text-sm opacity-70">/ {PLAN_PERIOD}</span></p>
            <ul className="mt-6 flex-1 space-y-2.5 text-[0.98rem]">
              {p.features.map((f) => <li key={f} className="flex gap-2.5"><span className="text-quartz">✓</span>{f}</li>)}
            </ul>
            <Link href={`/api/checkout?plan=${id}`} className={`btn mt-8 ${featured ? "btn-quartz" : "btn-dark"}`}>Get started</Link>
          </div>
        );
      })}
    </div>
  );
}
