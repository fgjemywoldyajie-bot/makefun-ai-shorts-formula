// Entry for make.fun — Best AI Shorts Formula (u-jackxyz72).
// A compact, repeatable formula: hook lock, caption system, retention
// beat map and tool chain, applied beat by beat to the example Short
// "I Let My AI Farm a Testnet While I Slept" (30s, faceless).
// Re-hooks land at 5s, 12s and 18s (one trade each); the 22s fail is the
// turn, and the 27s balance plus the "tomorrow?" question loops the
// series back into the next Short's hook.
// Deterministic: no network, no randomness, no clock. Same bytes every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT: string = "HOOK 0-2s: alarm 06:00, balance +$12.40, VO 'My AI earned while I slept. How?' CAP: word-by-word bold white, yellow $/numbers, low. BEATS: 5s 02:00, 12s 03:30, 18s 05:00 trades; 22s the fail; 27s balance + 'tomorrow?' loops daily. TOOLS: CapCut captions, ElevenLabs, 9:16 30fps.";

// Guard: the gate requires 1-280 UTF-8 chars, not only whitespace.
if (TEXT.length < 1 || TEXT.length > 280 || TEXT.trim().length === 0) {
  throw new Error("entry text fails the gate: length " + TEXT.length);
}
const outDir: string = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log("wrote entry.txt (" + TEXT.length + " chars)");
