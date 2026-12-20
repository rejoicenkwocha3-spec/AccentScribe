import test from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { pcmToWav } from "../lib/audio.ts";
import { toSrt, toVtt, toTxt, stamp } from "../lib/formats.ts";
import { verifyStripeSignature } from "../lib/stripe.ts";
import { buildPrompt } from "../lib/gemini.ts";

test("pcmToWav writes a valid 24kHz mono 16-bit header", () => {
  const w = pcmToWav(Buffer.alloc(48000));
  assert.equal(w.toString("ascii", 0, 4), "RIFF"); assert.equal(w.toString("ascii", 8, 12), "WAVE");
  assert.equal(w.readUInt32LE(24), 24000); assert.equal(w.readUInt16LE(22), 1); assert.equal(w.readUInt16LE(34), 16);
  assert.equal(w.readUInt32LE(40), 48000); assert.equal(w.length, 44 + 48000); assert.equal(w.readUInt32LE(4), 36 + 48000);
});
test("timestamps format and carry correctly", () => {
  assert.equal(stamp(3661.5), "01:01:01,500"); assert.equal(stamp(0.9996), "00:00:01,000"); assert.equal(stamp(5, "."), "00:00:05.000");
});
test("SRT / VTT / TXT output", () => {
  const segs = [{ start: 0, end: 2.5, speaker: "Speaker 1", text: "Hello." }, { start: 2.5, end: 4, speaker: "", text: "Hi." }];
  assert.equal(toSrt(segs), "1\n00:00:00,000 --> 00:00:02,500\nSpeaker 1: Hello.\n\n2\n00:00:02,500 --> 00:00:04,000\nHi.\n");
  assert.ok(toVtt(segs).startsWith("WEBVTT\n\n00:00:00.000 --> 00:00:02.500\n<v Speaker 1>Hello."));
  assert.equal(toTxt(segs), "[00:00] Speaker 1: Hello.\n[00:02] Hi.");
});
test("Stripe signature verification", () => {
  const secret = "whsec_test", body = '{"id":"evt_1"}', now = Date.now(), t = Math.floor(now / 1000);
  const sig = createHmac("sha256", secret).update(`${t}.${body}`).digest("hex");
  assert.equal(verifyStripeSignature(body, `t=${t},v1=${sig}`, secret, 300, now), true);
  assert.equal(verifyStripeSignature(body + " ", `t=${t},v1=${sig}`, secret, 300, now), false);
  assert.equal(verifyStripeSignature(body, `t=${t},v1=${sig}`, "other", 300, now), false);
  assert.equal(verifyStripeSignature(body, `t=${t - 1000},v1=${sig}`, secret, 300, now), false);
  assert.equal(verifyStripeSignature(body, null, secret), false);
});
test("prompt carries keyterms, accent and language", () => {
  const p = buildPrompt({ diarize: true, intelligence: false, language: "Yoruba", keyterms: ["Okonkwo"], accentHint: "Nigerian English" });
  assert.match(p, /Yoruba/); assert.match(p, /Okonkwo/); assert.match(p, /Nigerian English/); assert.match(p, /Speaker 1/);
});
