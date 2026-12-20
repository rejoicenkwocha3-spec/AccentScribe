export const SITE = { name: "AccentScribe", tagline: "Speech-to-text that understands every accent.", url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000" };

export interface NavLink { label: string; href: string; note?: string }
export interface NavGroup { title: string; links: NavLink[] }
export interface NavMenu { label: string; href?: string; groups?: NavGroup[]; featured?: { eyebrow: string; title: string; href: string } }

export const NAV: NavMenu[] = [
  { label: "Platform", groups: [
    { title: "APIs", links: [
      { label: "Platform overview", href: "/platform" }, { label: "Speech-to-text", href: "/product/speech-to-text" },
      { label: "Text-to-speech", href: "/product/text-to-speech" }, { label: "Voice agent", href: "/product/voice-agents", note: "Early access" },
      { label: "Audio intelligence", href: "/product/audio-intelligence" } ] },
    { title: "Explore", links: [{ label: "Languages & accents", href: "/languages" }, { label: "Workspace", href: "/dashboard" }, { label: "Transcribe a file", href: "/dashboard/transcribe" }] },
  ], featured: { eyebrow: "Featured", title: "Introducing AccentScribe: speech-to-text built for how people really sound", href: "/blog/introducing-accentscribe" } },
  { label: "Solutions", groups: [
    { title: "Use case", links: [{ label: "Transcription", href: "/solutions/transcription" }, { label: "Conversational AI", href: "/solutions/conversational-ai" }, { label: "Speech analytics", href: "/solutions/speech-analytics" }] },
    { title: "Industry", links: [{ label: "Contact centers", href: "/solutions/contact-centers" }, { label: "Restaurants", href: "/solutions/restaurants" }, { label: "Pharma", href: "/solutions/pharma" }, { label: "Medical", href: "/solutions/medical" }, { label: "Government", href: "/solutions/government" }] },
  ] },
  { label: "Resources", groups: [
    { title: "Learn", links: [{ label: "All resources", href: "/resources" }, { label: "Blog", href: "/blog" }, { label: "Customer stories", href: "/customers" }, { label: "Webinars", href: "/webinars" }] },
    { title: "Connect", links: [{ label: "Partners", href: "/partners" }, { label: "Marketplace", href: "/marketplace" }, { label: "Events", href: "/events" }, { label: "Startup program", href: "/startup-program" }] },
  ], featured: { eyebrow: "Featured", title: "Choosing a transcription tool when your speakers don’t sound like the training data", href: "/blog/accent-robust-transcription" } },
  { label: "Developers", groups: [
    { title: "Build", links: [{ label: "Docs", href: "/docs" }, { label: "Changelog", href: "/changelog" }, { label: "Playground", href: "/dashboard/transcribe" }] },
    { title: "Support", links: [{ label: "Help center", href: "/docs" }, { label: "System status", href: "/status" }, { label: "Contact us", href: "/contact-us" }] },
  ], featured: { eyebrow: "Featured", title: "Open the playground and transcribe your first file", href: "/dashboard/transcribe" } },
  { label: "Pricing", href: "/pricing" },
];

export const FOOTER: NavGroup[] = [
  { title: "Platform", links: [{ label: "Overview", href: "/platform" }, { label: "Speech-to-text", href: "/product/speech-to-text" }, { label: "Text-to-speech", href: "/product/text-to-speech" }, { label: "Voice agent", href: "/product/voice-agents" }, { label: "Audio intelligence", href: "/product/audio-intelligence" }, { label: "Languages & accents", href: "/languages" }] },
  { title: "Solutions", links: [{ label: "Contact centers", href: "/solutions/contact-centers" }, { label: "Restaurants", href: "/solutions/restaurants" }, { label: "Pharma", href: "/solutions/pharma" }, { label: "Medical", href: "/solutions/medical" }, { label: "Government", href: "/solutions/government" }, { label: "Transcription", href: "/solutions/transcription" }, { label: "Conversational AI", href: "/solutions/conversational-ai" }, { label: "Speech analytics", href: "/solutions/speech-analytics" }] },
  { title: "Resources", links: [{ label: "Customers", href: "/customers" }, { label: "Partners", href: "/partners" }, { label: "Marketplace", href: "/marketplace" }, { label: "Blog", href: "/blog" }, { label: "Events", href: "/events" }, { label: "Webinars", href: "/webinars" }, { label: "Startup program", href: "/startup-program" }] },
  { title: "Company", links: [{ label: "About", href: "/about" }, { label: "Careers", href: "/careers" }, { label: "Contact us", href: "/contact-us" }, { label: "Pricing", href: "/pricing" }] },
  { title: "Developers", links: [{ label: "Docs", href: "/docs" }, { label: "Status", href: "/status" }, { label: "Changelog", href: "/changelog" }, { label: "Playground", href: "/dashboard/transcribe" }, { label: "Help", href: "/docs" }] },
];
