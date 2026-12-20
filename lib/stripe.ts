import { createHmac, timingSafeEqual } from "node:crypto";

/** Verify a Stripe webhook signature (https://docs.stripe.com/webhooks#verify-manually). */
export function verifyStripeSignature(payload: string, header: string | null, secret: string, toleranceSec = 300, now = Date.now()): boolean {
  if (!header) return false;
  const parts = Object.fromEntries(header.split(",").map((kv) => { const i = kv.indexOf("="); return [kv.slice(0, i), kv.slice(i + 1)]; }));
  const t = Number(parts.t); const v1 = header.split(",").filter((p) => p.startsWith("v1=")).map((p) => p.slice(3));
  if (!t || !v1.length || Math.abs(now / 1000 - t) > toleranceSec) return false;
  const expected = createHmac("sha256", secret).update(`${t}.${payload}`).digest();
  return v1.some((sig) => { const b = Buffer.from(sig, "hex"); return b.length === expected.length && timingSafeEqual(b, expected); });
}
