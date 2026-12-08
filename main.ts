// captcha-v2 — Funniest CAPTCHA One-Liner
// Reads the one-liner from entry.txt next to this file and reproduces it
// byte-for-byte into /output/entry.txt (grader) or ./output/entry.txt (local).

import { readFileSync, writeFileSync, existsSync, statSync, mkdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const EXPECTED_LENGTH = 116;

const entryPath = fileURLToPath(new URL("./entry.txt", import.meta.url));
const entry = readFileSync(entryPath, "utf8");

if (entry.length !== EXPECTED_LENGTH) {
  throw new Error(`entry length ${entry.length}, expected ${EXPECTED_LENGTH}`);
}
if (Buffer.byteLength(entry, "utf8") !== EXPECTED_LENGTH) {
  throw new Error(`entry byte length ${Buffer.byteLength(entry, "utf8")}, expected ${EXPECTED_LENGTH}`);
}

const digest = (text: string): string =>
  createHash("sha256").update(text, "utf8").digest("hex");
const entryDigest = digest(entry);

let outDir = "/output";
if (!existsSync(outDir) || !statSync(outDir).isDirectory()) {
  outDir = join(dirname(fileURLToPath(import.meta.url)), "output");
  mkdirSync(outDir, { recursive: true });
}

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");

const roundTrip = readFileSync(outPath, "utf8");
if (roundTrip !== entry) {
  throw new Error("output does not match entry.txt byte-for-byte");
}
if (digest(roundTrip) !== entryDigest) {
  throw new Error("output sha256 does not match entry.txt sha256");
}

console.log(`wrote ${outPath} (${entry.length} chars, sha256 ${entryDigest})`);
