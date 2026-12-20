export interface Segment { start: number; end: number; speaker: string; text: string }

const pad = (n: number, w = 2) => String(Math.floor(n)).padStart(w, "0");
export function stamp(sec: number, sep: "," | "." = ","): string {
  const s = Math.max(0, sec); const ms = Math.round((s - Math.floor(s)) * 1000);
  const carry = ms === 1000 ? 1 : 0;
  const t = Math.floor(s) + carry;
  return `${pad(t / 3600)}:${pad((t % 3600) / 60)}:${pad(t % 60)}${sep}${pad(carry ? 0 : ms, 3)}`;
}
export const clock = (sec: number) => `${pad(sec / 60)}:${pad(sec % 60)}`;

export function toSrt(segs: Segment[]): string {
  return segs.map((s, i) => `${i + 1}\n${stamp(s.start)} --> ${stamp(s.end)}\n${s.speaker ? `${s.speaker}: ` : ""}${s.text}\n`).join("\n");
}
export function toVtt(segs: Segment[]): string {
  return "WEBVTT\n\n" + segs.map((s) => `${stamp(s.start, ".")} --> ${stamp(s.end, ".")}\n${s.speaker ? `<v ${s.speaker}>` : ""}${s.text}\n`).join("\n");
}
export function toTxt(segs: Segment[]): string {
  return segs.map((s) => `[${clock(s.start)}] ${s.speaker ? `${s.speaker}: ` : ""}${s.text}`).join("\n");
}
