"use client";

import { useEffect, useRef, useState } from "react";

export type Cover = { title: string; by?: string; src: string };

export default function CoverGrid({ items, label }: { items: Cover[]; label: string }) {
  const [open, setOpen] = useState<Cover | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <>
      <ul className="cover-grid" aria-label={label}>
        {items.map((c) => (
          <li key={c.src}>
            <button
              type="button"
              className="cover-tile"
              title={c.by ? `${c.title} by ${c.by}` : c.title}
              onClick={(e) => {
                lastTrigger.current = e.currentTarget;
                setOpen(c);
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.src} alt="" loading="lazy" />
              <span>{c.title}</span>
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={open?.title}
        onClose={() => {
          setOpen(null);
          lastTrigger.current?.focus();
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(null);
        }}
      >
        {open && (
          <figure>
            <button
              type="button"
              className="lightbox-close"
              aria-label="Close"
              onClick={() => setOpen(null)}
            >
              ×
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={open.src} alt={`Cover of ${open.title}`} />
            <figcaption>
              <b>{open.title}</b>
              {open.by && <span> by {open.by}</span>}
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}
