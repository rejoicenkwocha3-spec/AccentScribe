// Single source of truth for plans, prices, limits. Prices come from the owner's brief ($47 / $57 / $97).
// Allowances are product defaults and can be tuned here without touching any other file.
export type PlanId = "free" | "starter" | "growth" | "scale";

export interface Plan {
  id: PlanId;
  name: string;
  price: number; // USD
  blurb: string;
  minutes: number; // transcription minutes per period
  characters: number; // text-to-speech characters per period
  features: string[];
  link?: string; // Stripe Payment Link
}

// ASSUMPTION: billing period shown on cards. Change if your Stripe links are one-time or annual.
export const PLAN_PERIOD = "month";
export const PERIOD_DAYS = 30;

export const PLANS: Record<PlanId, Plan> = {
  free: {
    id: "free", name: "Free", price: 0, blurb: "Try AccentScribe on real recordings. No card needed.",
    minutes: 10, characters: 3000,
    features: ["10 transcription minutes / month", "3,000 text-to-speech characters / month", "Speaker labels & timestamps", "TXT, SRT, VTT, JSON export"],
  },
  starter: {
    id: "starter", name: "Starter", price: 47, blurb: "For individuals and small projects transcribing regularly.",
    minutes: 300, characters: 100_000,
    features: ["300 transcription minutes / month", "100,000 text-to-speech characters / month", "Custom vocabulary (keyterms)", "Summaries, topics & sentiment", "Email support"],
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_STARTER ?? "https://buy.stripe.com/test_bJe9AT7cYdBH3Fx5NE2Ji00",
  },
  growth: {
    id: "growth", name: "Growth", price: 57, blurb: "For teams with a steady stream of calls, interviews and media.",
    minutes: 1000, characters: 400_000,
    features: ["1,000 transcription minutes / month", "400,000 text-to-speech characters / month", "Everything in Starter", "Priority processing queue", "Priority support"],
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_GROWTH ?? "https://buy.stripe.com/test_aFa8wP7cYdBHgsjgsi2Ji01",
  },
  scale: {
    id: "scale", name: "Scale", price: 97, blurb: "For high-volume workflows and multi-accent customer audio.",
    minutes: 3000, characters: 1_500_000,
    features: ["3,000 transcription minutes / month", "1,500,000 text-to-speech characters / month", "Everything in Growth", "Onboarding session", "Dedicated support channel"],
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_SCALE ?? "https://buy.stripe.com/test_3cIeVdgNyeFL2Bt4JA2Ji02",
  },
};

export const PAID_PLANS: PlanId[] = ["starter", "growth", "scale"];

// Stripe Checkout amount (cents) → plan. Used by the verified webhook.
export const PLAN_BY_AMOUNT: Record<number, PlanId> = { 4700: "starter", 5700: "growth", 9700: "scale" };

export const MAX_UPLOAD_BYTES = 14 * 1024 * 1024; // keeps base64 payload under Gemini's 20 MB inline limit
export const MAX_TTS_CHARS = 5000;
export const ACCEPTED_AUDIO = ["audio/mpeg", "audio/mp3", "audio/wav", "audio/x-wav", "audio/mp4", "audio/x-m4a", "audio/aac", "audio/ogg", "audio/flac", "audio/webm", "video/mp4", "video/webm"];
