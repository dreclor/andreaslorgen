#!/usr/bin/env node
// Encrypts private essays so they can be committed to this public repo.
//
// Reads every .md with `locked: true` in its frontmatter from the private folder
// (ESSAYS_PRIVATE_DIR, default ~/andreaslorgen-private), renders it with the site's
// Markdown pipeline, and writes locked/<slug>.json: the title, date and HTML
// encrypted with AES-256-GCM under a key derived with PBKDF2-SHA256 from the
// password in ESSAY_PASSWORD_FILE (default <private dir>/.essay-password).
// The page /<slug> asks for the password and decrypts in the browser.
//
// Usage: npm run lock
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import matter from "gray-matter";
import { renderMarkdown, toDateString } from "../lib/markdown.mjs";

const ITERATIONS = 310000;
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const OUT_DIR = path.join(ROOT, "locked");
const PRIVATE_DIR = path.resolve(
  process.env.ESSAYS_PRIVATE_DIR || path.join(os.homedir(), "andreaslorgen-private")
);
const PASSWORD_FILE = process.env.ESSAY_PASSWORD_FILE || path.join(PRIVATE_DIR, ".essay-password");

function fail(msg) {
  console.error(`lock: ${msg}`);
  process.exit(1);
}

if (!fs.existsSync(PRIVATE_DIR)) fail(`private folder not found: ${PRIVATE_DIR}`);
if (!fs.existsSync(PASSWORD_FILE)) fail(`password file not found: ${PASSWORD_FILE}`);
const password = fs.readFileSync(PASSWORD_FILE, "utf8").replace(/\r?\n$/, "");
if (!password) fail("password file is empty");

fs.mkdirSync(OUT_DIR, { recursive: true });
const written = new Set();

for (const file of fs.readdirSync(PRIVATE_DIR).filter((f) => f.endsWith(".md"))) {
  const { data, content } = matter(fs.readFileSync(path.join(PRIVATE_DIR, file), "utf8"));
  if (!data.locked) continue;
  const slug = String(data.slug || file.replace(/\.md$/, ""));
  if (!/^[a-z0-9-]+$/.test(slug)) fail(`bad slug "${slug}" in ${file}`);

  const payload = JSON.stringify({
    title: String(data.title ?? slug),
    date: toDateString(data.date),
    html: await renderMarkdown(content),
  });

  const salt = crypto.randomBytes(16);
  const iv = crypto.randomBytes(12);
  const key = crypto.pbkdf2Sync(password, salt, ITERATIONS, 32, "sha256");
  const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
  const ct = Buffer.concat([cipher.update(payload, "utf8"), cipher.final(), cipher.getAuthTag()]);

  const out = {
    v: 1,
    slug,
    kdf: { name: "PBKDF2", hash: "SHA-256", iterations: ITERATIONS, salt: salt.toString("base64") },
    cipher: { name: "AES-GCM", iv: iv.toString("base64") },
    ciphertext: ct.toString("base64"),
  };
  fs.writeFileSync(path.join(OUT_DIR, `${slug}.json`), JSON.stringify(out, null, 2) + "\n");
  written.add(`${slug}.json`);
  console.log(`locked ${file} -> locked/${slug}.json`);
}

// Remove ciphertext for essays that are no longer locked in the private folder.
for (const f of fs.readdirSync(OUT_DIR)) {
  if (f.endsWith(".json") && !written.has(f)) {
    fs.unlinkSync(path.join(OUT_DIR, f));
    console.log(`removed locked/${f} (no longer locked)`);
  }
}
if (written.size === 0) console.log("no locked essays found");
