import Link from "next/link";

export function LogoMark({ size = 40, className = "" }: { size?: number; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/brand/icon-512.png" width={size} height={size} alt="" className={`rounded-[22%] ${className}`} />;
}

export function Logo({ dark = false, href = "/" }: { dark?: boolean; href?: string }) {
  return (
    <Link href={href} aria-label="AccentScribe home" className="flex shrink-0 items-center gap-2">
      <LogoMark size={36} />
      <span className={`wordmark text-[1.4rem] xs:text-[1.7rem] leading-none ${dark ? "text-white" : "text-ink"}`}>AccentScribe</span>
    </Link>
  );
}
