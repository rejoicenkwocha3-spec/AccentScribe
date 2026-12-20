import type { ReactNode } from "react";
export const PageTitle = ({ title, sub, action }: { title: string; sub?: string; action?: ReactNode }) => (
  <div className="mb-10 flex flex-wrap items-end justify-between gap-4"><div><h1 className="display h-lg">{title}</h1>{sub && <p className="mt-2 text-lg text-neutral-600">{sub}</p>}</div>{action}</div>
);
export const Meter = ({ label, used, total, unit }: { label: string; used: number; total: number; unit: string }) => {
  const pct = Math.min(100, total ? (used / total) * 100 : 0);
  return (
    <div className="card p-6"><div className="flex items-baseline justify-between"><p className="eyebrow">{label}</p><p className="mono text-xs text-neutral-500">{Math.round(pct)}%</p></div>
      <p className="display mt-3 text-[2.6rem]">{Math.max(0, total - used).toLocaleString(undefined, { maximumFractionDigits: 1 })}<span className="ml-2 text-base font-normal text-neutral-500">{unit} left</span></p>
      <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-black/10" role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100} aria-label={label}><div className={`h-full rounded-full ${pct > 90 ? "bg-clay" : "bg-quartz"}`} style={{ width: `${pct}%` }} /></div>
      <p className="mt-2 text-sm text-neutral-500">{used.toLocaleString(undefined, { maximumFractionDigits: 1 })} of {total.toLocaleString()} {unit} used</p></div>
  );
};
export const StatusPill = ({ s }: { s: string }) => (
  <span className={`mono rounded-full px-3 py-1 text-[0.65rem] ${s === "completed" ? "bg-phosphor/30" : s === "failed" ? "bg-clay/15 text-clay" : "bg-brass/50"}`}>{s}</span>
);
