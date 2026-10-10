"use client";
import { useCallback, useEffect, useState } from "react";
import { Cover } from "./Art";
import type { GalleryItem } from "@/lib/data";

// Polaroid grid with a keyboard-friendly lightbox. Production: images from a Supabase Storage bucket.
export default function Gallery({ items }: { items: GalleryItem[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const go = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);

  useEffect(() => {
    if (open === null) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", key);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", key);
    };
  }, [open, go]);

  const tilts = [-2.2, 1.6, -1, 2, -1.6, 1];
  const cur = open !== null ? items[open] : null;

  return (
    <>
      <div className="polaroids">
        {items.map((g, i) => (
          <button key={i} className="polaroid" style={{ ["--r" as string]: `${tilts[i % tilts.length]}deg` }} onClick={() => setOpen(i)} aria-label={`Open photo: ${g.caption}`}>
            <span className="ph"><Cover scene={g.scene} src={g.src} alt={g.caption} tone={g.tone} crop={g.flip} /></span>
            <span className="cap">{g.caption}</span>
          </button>
        ))}
      </div>

      {cur && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={cur.caption} onClick={() => setOpen(null)}>
          <figure onClick={(e) => e.stopPropagation()}>
            <div className="lb-img"><Cover scene={cur.scene} src={cur.src} alt={cur.caption} tone={cur.tone} crop={cur.flip} /></div>
            <figcaption className="mono">{cur.caption} · {open! + 1}/{items.length}</figcaption>
          </figure>
          <button className="lb-btn lb-x" onClick={() => setOpen(null)} aria-label="Close" autoFocus>✕</button>
          <button className="lb-btn lb-prev" onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label="Previous photo">←</button>
          <button className="lb-btn lb-next" onClick={(e) => { e.stopPropagation(); go(1); }} aria-label="Next photo">→</button>
        </div>
      )}
    </>
  );
}
