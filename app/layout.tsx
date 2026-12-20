import type { Metadata, Viewport } from "next";
import "@fontsource-variable/work-sans";
import "@fontsource-variable/instrument-sans/wdth.css";
import "@fontsource-variable/fraunces";
import "@fontsource/azeret-mono/400.css";
import "@fontsource/azeret-mono/500.css";
import "./globals.css";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} — Speech-to-text that understands every accent`, template: `%s | ${SITE.name}` },
  description: "AccentScribe transcribes recordings into accurate, speaker-labelled text across accents and languages, with text-to-speech and audio intelligence in one workspace.",
  icons: { icon: "/icon.png", apple: "/apple-icon.png" },
  openGraph: { title: SITE.name, description: SITE.tagline, siteName: SITE.name, type: "website", images: ["/brand/icon-512.png"] },
};
export const viewport: Viewport = { themeColor: "#fcfaf8", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
