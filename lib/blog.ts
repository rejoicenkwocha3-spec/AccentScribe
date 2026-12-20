export interface Post { slug: string; title: string; category: string; date: string; excerpt: string; body: string[] }

export const POSTS: Post[] = [
  { slug: "introducing-accentscribe", title: "Introducing AccentScribe: speech-to-text built for how people really sound", category: "Announcements", date: "December 20, 2026",
    excerpt: "Why we built a transcription workspace that treats accents as signal, not noise.",
    body: [
      "Most transcription tools are tuned on a narrow slice of speech and then asked to cope with everyone else. The result is familiar: a colleague’s name mangled every time, a customer’s sentence quietly rewritten into something more ‘standard’, a transcript you have to re-listen to before you can trust it.",
      "AccentScribe starts from the opposite assumption. The way a person speaks is information to be preserved. Our transcripts are verbatim by design, we identify the language and the accent we hear, and we let you tell us in advance which accent or vocabulary to expect.",
      "The workspace covers the whole path from recording to deliverable. Upload a file, get a punctuated transcript with timestamps and speaker labels, read an automatic summary with topics and sentiment, and export to TXT, SRT, VTT or JSON. When you need audio instead of text, the same account includes text-to-speech with twelve voices.",
      "AccentScribe is new. Some things — a public API, live voice agents, team workspaces — are not built yet, and we’d rather say so than imply otherwise. Tell us what you need next and it will shape the roadmap.",
    ] },
  { slug: "accent-robust-transcription", title: "Choosing a transcription tool when your speakers don’t sound like the training data", category: "AI Engineering & Research", date: "December 18, 2026",
    excerpt: "A practical checklist for evaluating transcription quality across accents, noise and jargon.",
    body: [
      "Headline accuracy numbers are usually measured on clean, mainstream speech. Your audio probably isn’t. Before you commit to a tool, build a small test set that looks like your real recordings: the accents you actually serve, the background noise you actually have, and the names and terms that actually matter.",
      "Score it the way a human reviewer would. Count the errors that change meaning — wrong names, wrong numbers, flipped negations — separately from cosmetic ones like punctuation. A transcript with a few dropped commas is usable; one that turns ‘fifteen’ into ‘fifty’ is not.",
      "Check what the tool does when it is unsure. Systems that silently ‘normalise’ an unfamiliar pronunciation into a more common word look fluent and are wrong. Prefer verbatim behaviour and the ability to supply expected terms in advance.",
      "Finally, test the edges of the workflow: long files, overlapping speakers, and exports. A tool that is 2% more accurate but cannot give you timestamps or subtitles may cost you more than it saves.",
    ] },
  { slug: "subtitles-from-transcripts", title: "From transcript to subtitles: SRT and VTT in one click", category: "Guides", date: "December 16, 2026",
    excerpt: "How timestamped segments become subtitle files, and how to keep captions readable.",
    body: [
      "Every AccentScribe transcript is stored as timestamped segments. That structure is what lets us produce subtitle files directly: SRT for most video editors and platforms, VTT for the web.",
      "Open any completed transcript and choose an export format. SRT numbers each cue and uses comma-separated milliseconds; VTT uses a WEBVTT header and dot-separated milliseconds and can carry speaker names as voice tags.",
      "For readable captions, keep an eye on segment length. Very long segments make for dense on-screen text; you can edit the file in any subtitle editor after export.",
    ] },
  { slug: "custom-vocabulary-guide", title: "Custom vocabulary: how to get names and jargon spelled right", category: "Guides", date: "December 14, 2026",
    excerpt: "Use keyterms to steer spelling for product names, people and specialist terms.",
    body: [
      "Proper nouns and specialist terms are where transcripts usually go wrong. AccentScribe lets you list up to 50 keyterms with each upload; they are passed to the model as exact spellings to use whenever those words occur.",
      "Keep the list short and relevant to the recording — a handful of the most important names beats a long glossary. Use the spelling you want to see in the output, including capitalisation and punctuation.",
      "Keyterms guide spelling; they do not make the model invent words that were not spoken. If a term never occurs in the audio, it will not appear in the transcript.",
    ] },
];
