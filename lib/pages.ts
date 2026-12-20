import type { HeroTone } from "@/components/ui";

export interface Product {
  slug: string; early?: boolean; tone: HeroTone; title: string; sub: string; title2: string; sub2: string;
  features: { t: string; d: string }[]; useCases: string[]; facts: { n: string; l: string }[];
  modelsTitle: string; models: { name: string; d: string; tags: string[] }[]; faqs: { q: string; a: string }[];
}

export const PRODUCTS: Product[] = [
  { slug: "speech-to-text", tone: "plum", title: "Speech-to-text that respects how people speak.", sub: "Upload a recording and get a verbatim, punctuated, speaker-labelled transcript with timestamps — tuned to hold up across accents and real-world audio.",
    title2: "Let’s talk features", sub2: "Verbatim text, the right spellings, and clear structure you can use straight away.",
    features: [
      { t: "Accent-aware transcription", d: "We transcribe what was said, not a ‘corrected’ version. Tell us the accent to expect and we use it to resolve ambiguous sounds." },
      { t: "Language detection", d: "The spoken language and dominant accent are identified for every file, or you can set the language yourself." },
      { t: "Speaker labels", d: "Conversations are split by speaker and labelled consistently so interviews and calls are easy to follow." },
      { t: "Custom vocabulary", d: "Add up to 50 keyterms — names, brands, jargon — and they’ll be spelled exactly as you write them." },
      { t: "Timestamps everywhere", d: "Every segment carries start and end times, powering search, review and subtitle exports." },
      { t: "Export anywhere", d: "Download TXT, SRT, VTT or JSON, or keep working in your workspace." } ],
    useCases: ["transcription", "contact-centers", "medical", "speech-analytics", "pharma", "conversational-ai"],
    facts: [{ n: "7", l: "upload formats" }, { n: "14 MB", l: "maximum file size" }, { n: "4", l: "export formats" }],
    modelsTitle: "Built for different kinds of speech", models: [
      { name: "Accent-aware transcription", d: "Verbatim transcripts for interviews, calls, lectures and media.", tags: ["Verbatim", "Timestamps", "Speaker labels"] },
      { name: "Keyterm-guided transcription", d: "Steer spelling for names and specialist vocabulary in each recording.", tags: ["Custom vocabulary", "Jargon", "Names"] } ],
    faqs: [
      { q: "How accurate is AccentScribe?", a: "Accuracy depends on audio quality, the accent and the vocabulary. We don’t publish a headline number we can’t back up — we recommend testing with your own recordings on the Free plan." },
      { q: "Which file types can I upload?", a: "MP3, WAV, M4A, OGG, FLAC, WEBM and MP4, up to 14 MB per file." },
      { q: "Does AccentScribe support real-time streaming?", a: "Not yet. Today AccentScribe transcribes uploaded recordings. Streaming is on our roadmap." },
      { q: "How is usage counted?", a: "Transcription is counted in audio minutes, measured from the file’s own metadata. Failed jobs are not charged." } ] },
  { slug: "text-to-speech", tone: "purple", title: "Natural text-to-speech, ready to download.", sub: "Paste text, choose from twelve voices and get studio-ready WAV audio in seconds, generated from the same workspace as your transcripts.",
    title2: "Speaking of features", sub2: "Clear, natural voices with the controls that matter.",
    features: [
      { t: "Twelve voices", d: "Choose from a range of tones and characters, from warm and friendly to crisp and professional." },
      { t: "Instant playback", d: "Preview every generation in the browser, then download it as a WAV file." },
      { t: "History in your workspace", d: "Past generations are saved privately so you can replay or download them again." },
      { t: "Transparent usage", d: "Usage is counted per character of input text, shown live in your dashboard." },
      { t: "Pairs with transcription", d: "Turn a transcript, summary or script back into audio without leaving the platform." },
      { t: "Private by default", d: "Generated audio is stored in your own folder and is never shared." } ],
    useCases: ["conversational-ai", "restaurants", "contact-centers", "transcription"],
    facts: [{ n: "12", l: "voices" }, { n: "5,000", l: "characters per generation" }, { n: "24 kHz", l: "WAV output" }],
    modelsTitle: "Built for different kinds of voice projects", models: [
      { name: "Narration", d: "Read articles, scripts and documentation aloud.", tags: ["Long-form", "Clear", "Natural"] },
      { name: "Prompts & announcements", d: "Short, consistent audio for phone menus, kiosks and notifications.", tags: ["Short-form", "Consistent", "Quick"] } ],
    faqs: [
      { q: "What format is the audio?", a: "Mono 24 kHz, 16-bit WAV." },
      { q: "Is there a length limit?", a: "Up to 5,000 characters per generation, within your plan’s monthly allowance." },
      { q: "Can I clone a voice?", a: "No. AccentScribe offers a fixed set of voices." },
      { q: "Can I use the audio commercially?", a: "Yes, subject to our Terms and the content you provide." } ] },
  { slug: "voice-agents", early: true, tone: "ink", title: "Voice agents, built on the same foundation.", sub: "We’re designing a Voice Agent product that combines listening, reasoning and speaking in one conversation. It’s in early access — request a place and help shape it.",
    title2: "What we’re building", sub2: "A preview of the design. These capabilities are not yet generally available.",
    features: [
      { t: "One connection for the conversation", d: "Speech in, speech out, with turn-taking handled for you instead of silence timers you tune by hand." },
      { t: "Natural turn-taking", d: "Detect when a caller has finished, handle interruptions and stay quiet through pauses." },
      { t: "Bring your own logic", d: "Call your own tools and systems mid-conversation to look up data or book appointments." },
      { t: "Accent-aware listening", d: "Built on the same accent-first approach as our transcription." },
      { t: "Swap voices and context", d: "Change the voice or add context without interrupting the call." },
      { t: "Transcripts for every call", d: "Every conversation lands in your workspace with speaker labels and summaries." } ],
    useCases: ["contact-centers", "restaurants", "conversational-ai"],
    facts: [{ n: "Early", l: "access status" }, { n: "0", l: "production claims we can’t back up" }],
    modelsTitle: "Where it could fit", models: [
      { name: "Customer service", d: "Answer common questions and hand off to a person when needed.", tags: ["Support", "Hand-off"] },
      { name: "Appointments & orders", d: "Collect details, confirm them back and write them to your systems.", tags: ["Booking", "Tools"] } ],
    faqs: [
      { q: "Can I use Voice Agent today?", a: "Not yet. It is in early access with a small group. Request access and we’ll be in touch." },
      { q: "What can I use today?", a: "Speech-to-text, text-to-speech and audio intelligence are live in your workspace now." },
      { q: "Will it support my own language model?", a: "That’s the plan. Tell us what you’d want to connect when you request access." } ] },
  { slug: "audio-intelligence", tone: "glass", title: "Understand what’s in the audio, not just the words.", sub: "Every completed transcript can include a summary, key topics, overall sentiment, and the language and accent we detected.",
    title2: "Intelligence you can use", sub2: "Fast context that saves you from re-listening.",
    features: [
      { t: "Summaries", d: "A short, readable summary of each recording so you know what matters before you open the transcript." },
      { t: "Topics", d: "Up to six topics pulled from the conversation for quick tagging and search." },
      { t: "Sentiment", d: "An overall positive, neutral, negative or mixed read on the conversation." },
      { t: "Language & accent detection", d: "The language and dominant accent we hear, recorded with every transcript." },
      { t: "Structured output", d: "Everything is validated and stored as structured data, and available in the JSON export." },
      { t: "Switch it off", d: "Don’t need it? Turn intelligence off per upload and keep transcripts lean." } ],
    useCases: ["speech-analytics", "contact-centers", "transcription", "pharma"],
    facts: [{ n: "4", l: "sentiment labels" }, { n: "6", l: "topics per recording" }],
    modelsTitle: "Built for different kinds of analysis", models: [
      { name: "Conversation summaries", d: "Digest calls, meetings and interviews in seconds.", tags: ["Summary", "Topics"] },
      { name: "Sentiment overview", d: "Spot positive and negative conversations at a glance.", tags: ["Sentiment", "Triage"] } ],
    faqs: [
      { q: "Is intelligence a separate charge?", a: "No. It is included in your transcription minutes." },
      { q: "Are the summaries always right?", a: "They are AI-generated and should be reviewed before you rely on them for important decisions." },
      { q: "Can I get the data programmatically?", a: "Download the JSON export today. A public API is on the roadmap." } ] },
];

export interface Solution { slug: string; kind: "Use case" | "Industry"; tone: HeroTone; title: string; sub: string; points: { t: string; d: string }[]; steps: string[]; faqs: { q: string; a: string }[]; note?: string }

export const SOLUTIONS: Solution[] = [
  { slug: "transcription", kind: "Use case", tone: "plum", title: "Transcription for every kind of recording.", sub: "Interviews, lectures, podcasts and meetings, turned into searchable text with the speakers and spellings intact.",
    points: [{ t: "Verbatim by default", d: "Words are written as spoken, so quotes stay accurate." }, { t: "Speakers and timestamps", d: "Jump from any line to the exact moment in the audio." }, { t: "Subtitles included", d: "Export SRT and VTT directly from the transcript." }, { t: "Names handled", d: "Add keyterms so people and products are spelled correctly." }],
    steps: ["Upload your recording", "Choose language, accent and keyterms", "Review, search and export"],
    faqs: [{ q: "Can I transcribe video?", a: "Yes — MP4 and WEBM files are accepted; we process the audio track." }, { q: "Can I edit transcripts?", a: "Editing in the browser isn’t available yet. Export and edit in your tool of choice." }] },
  { slug: "conversational-ai", kind: "Use case", tone: "purple", title: "A listening layer for conversational AI.", sub: "Give your assistants accurate transcripts of how real people speak, and a voice to answer with.",
    points: [{ t: "Accent-robust input", d: "Better text in means better answers out." }, { t: "Voices out", d: "Generate spoken replies with twelve voices." }, { t: "Structured data", d: "JSON exports include segments, language and accent." }, { t: "Voice Agent early access", d: "Help shape our live conversation product." }],
    steps: ["Collect representative audio", "Transcribe and review output", "Feed text into your assistant and speak the reply"],
    faqs: [{ q: "Is there a streaming API?", a: "Not yet. Today you can upload files and export JSON; a public API is planned." }, { q: "Can AccentScribe run my agent?", a: "Voice Agent is in early access — request a place from its product page." }] },
  { slug: "speech-analytics", kind: "Use case", tone: "glass", title: "Speech analytics without the manual listening.", sub: "Turn recordings into summaries, topics and sentiment so patterns surface faster.",
    points: [{ t: "Summaries", d: "Understand a conversation in seconds." }, { t: "Topic tagging", d: "See what customers and colleagues are talking about." }, { t: "Sentiment triage", d: "Prioritise negative or mixed conversations for review." }, { t: "Exportable data", d: "Bring results into your own reporting." }],
    steps: ["Batch your recordings in", "Switch on audio intelligence", "Export JSON to your analytics tools"],
    faqs: [{ q: "Does it work across accents?", a: "Accent awareness is central to how we transcribe, so analysis starts from accurate text." }, { q: "Can I analyse hundreds of files at once?", a: "Files are processed one at a time today; bulk upload is on the roadmap." }] },
  { slug: "contact-centers", kind: "Industry", tone: "orange", title: "Contact center audio, understood.", sub: "Accurate transcripts of customer calls — whatever accents your customers and agents bring.",
    points: [{ t: "Call transcripts", d: "Two-party conversations split into labelled speakers." }, { t: "Quality review", d: "Summaries and sentiment help you pick calls worth reviewing." }, { t: "Terminology", d: "Keep product names and plan codes spelled correctly." }, { t: "Search", d: "Find the moment a topic came up." }],
    steps: ["Export recordings from your phone system", "Upload and transcribe", "Review summaries and export results"],
    faqs: [{ q: "Do you integrate with my telephony platform?", a: "Not yet. Upload recordings directly; integrations are on our roadmap." }, { q: "How should I handle call-recording consent?", a: "You are responsible for lawful recording and consent. See our Terms." }] },
  { slug: "restaurants", kind: "Industry", tone: "umber", title: "Voice for restaurants and hospitality.", sub: "Capture phone orders and reservations from every kind of caller, and turn menus and announcements into speech.",
    points: [{ t: "Order transcripts", d: "Keep a written record of phone orders and special requests." }, { t: "Menu vocabulary", d: "Add dish names as keyterms so they’re spelled right." }, { t: "Spoken prompts", d: "Generate audio for hold messages and announcements." }, { t: "Multilingual guests", d: "Transcribe in the language your guests speak." }],
    steps: ["Upload call recordings", "Add your menu as keyterms", "Review orders in text"],
    faqs: [{ q: "Can AccentScribe answer my restaurant’s phone?", a: "Not today. That’s the aim of Voice Agent, now in early access." }] },
  { slug: "pharma", kind: "Industry", tone: "purple", title: "Transcripts for pharma and life sciences teams.", sub: "Accurate text for interviews, advisory boards and field calls, with specialist terms spelled correctly.",
    points: [{ t: "Specialist terms", d: "Supply drug and compound names as keyterms." }, { t: "Verbatim records", d: "Preserve exact wording for review." }, { t: "Searchable archives", d: "Find the discussion you need without re-listening." }, { t: "Exports", d: "Take text into your own document systems." }],
    steps: ["Prepare a glossary of terms", "Upload recordings", "Review and export"],
    faqs: [{ q: "Is AccentScribe validated for regulated use?", a: "No. AccentScribe is not currently certified for regulated pharma workflows. Contact us to discuss requirements before uploading sensitive material." }],
    note: "AccentScribe is a new service and does not currently hold compliance certifications. Do not upload regulated or confidential data without first agreeing terms with us." },
  { slug: "medical", kind: "Industry", tone: "glass", title: "Clearer transcripts for clinical conversations.", sub: "Support documentation workflows with transcripts that handle accents and medical vocabulary — with a clear view of our current limits.",
    points: [{ t: "Medical vocabulary", d: "Provide terms ahead of time to guide spelling." }, { t: "Speaker separation", d: "Clinician and patient lines are labelled apart." }, { t: "Accent-aware", d: "Built to cope with the range of voices in real clinics." }, { t: "Human review", d: "Transcripts are drafts for a clinician to check." }],
    steps: ["Record with proper consent", "Upload and transcribe", "Clinician reviews before use"],
    faqs: [{ q: "Is AccentScribe HIPAA compliant?", a: "Not at this time, and we don’t sign business associate agreements. Don’t upload protected health information." }, { q: "Is it a medical device?", a: "No. Transcripts are not medical advice or a substitute for clinical judgement." }],
    note: "AccentScribe is not HIPAA-certified and is not a medical device. Do not upload protected health information." },
  { slug: "government", kind: "Industry", tone: "ink", title: "Transcription for public-sector teams.", sub: "Hearings, public meetings and community consultations, captured accurately across the accents of the people you serve.",
    points: [{ t: "Inclusive accuracy", d: "Every resident’s voice deserves an accurate record." }, { t: "Accessible captions", d: "Export SRT and VTT for public video." }, { t: "Multilingual", d: "Transcribe sessions in many languages." }, { t: "Per-user access", d: "Every record is private to the account that created it." }],
    steps: ["Upload a meeting recording", "Transcribe with speaker labels", "Publish captions and minutes"],
    faqs: [{ q: "Do you hold government security certifications?", a: "No. We don’t currently hold FedRAMP or similar authorisations. Contact us to discuss your requirements." }],
    note: "AccentScribe does not currently hold government security authorisations. Contact us before using it for sensitive material." },
];
