import fs from "fs";
import path from "path";

// Encrypted essays written by `npm run lock` (scripts/lock-essays.mjs).
const DIR = path.join(process.cwd(), "locked");

export type LockedEssay = {
  v: 1;
  slug: string;
  kdf: { name: "PBKDF2"; hash: "SHA-256"; iterations: number; salt: string };
  cipher: { name: "AES-GCM"; iv: string };
  ciphertext: string;
};

export function getLockedSlugs(): string[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => f.replace(/\.json$/, ""));
}

export function getLockedEssay(slug: string): LockedEssay | null {
  const file = path.join(DIR, `${slug}.json`);
  if (!/^[a-z0-9-]+$/.test(slug) || !fs.existsSync(file)) return null;
  return JSON.parse(fs.readFileSync(file, "utf8")) as LockedEssay;
}
