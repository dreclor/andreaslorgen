"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import type { LockedEssay as Locked } from "@/lib/locked";

type Unlocked = { title: string; date: string; html: string };

const b64 = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
const toB64 = (buf: ArrayBuffer) => btoa(String.fromCharCode(...new Uint8Array(buf)));
const storageKey = (slug: string) => `essay-key:${slug}`;

function formatDate(iso: string) {
  return new Date(iso + "T12:00:00Z").toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

async function deriveKey(password: string, essay: Locked) {
  const base = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveKey"]
  );
  return crypto.subtle.deriveKey(
    { name: "PBKDF2", hash: "SHA-256", salt: b64(essay.kdf.salt), iterations: essay.kdf.iterations },
    base,
    { name: "AES-GCM", length: 256 },
    true,
    ["decrypt"]
  );
}

async function decrypt(key: CryptoKey, essay: Locked): Promise<Unlocked> {
  const plain = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: b64(essay.cipher.iv) },
    key,
    b64(essay.ciphertext)
  );
  return JSON.parse(new TextDecoder().decode(plain));
}

export default function LockedEssay({ essay }: { essay: Locked }) {
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [unlocked, setUnlocked] = useState<Unlocked | null>(null);

  // Reuse a key from earlier in this browser tab session, if there is one.
  useEffect(() => {
    const saved = sessionStorage.getItem(storageKey(essay.slug));
    if (!saved) return;
    crypto.subtle
      .importKey("raw", b64(saved), "AES-GCM", false, ["decrypt"])
      .then((key) => decrypt(key, essay))
      .then(setUnlocked)
      .catch(() => sessionStorage.removeItem(storageKey(essay.slug)));
  }, [essay]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!password) return;
    setBusy(true);
    setError("");
    try {
      const key = await deriveKey(password, essay);
      const result = await decrypt(key, essay);
      sessionStorage.setItem(
        storageKey(essay.slug),
        toB64(await crypto.subtle.exportKey("raw", key))
      );
      setUnlocked(result);
    } catch {
      setError("Sorry, that's not the right password. Try again?");
    } finally {
      setBusy(false);
    }
  }

  if (unlocked) {
    return (
      <article className="essay">
        <h1>{unlocked.title}</h1>
        <p className="essay-meta">
          {formatDate(unlocked.date)} &middot; by <Link href="/">Andreas Lorgen</Link>
        </p>
        <div className="essay-body" dangerouslySetInnerHTML={{ __html: unlocked.html }} />
      </article>
    );
  }

  return (
    <div className="essay">
      <div className="box locked-box">
        <h2 className="box-head blue">This essay is private</h2>
        <form onSubmit={onSubmit}>
          <p>I&apos;m only sharing this one with a few people for now. Enter the password to read it.</p>
          <label htmlFor="essay-password">Password:</label>
          <div className="locked-row">
            <input
              id="essay-password"
              type="password"
              autoComplete="current-password"
              autoFocus
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button type="submit" disabled={busy || !password}>
              {busy ? "Unlocking..." : "Unlock"}
            </button>
          </div>
          {error && (
            <p className="locked-error" role="alert">
              {error}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
