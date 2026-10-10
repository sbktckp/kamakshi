"use client";
import { useEffect, useRef } from "react";

// "Kamakshi" means "the one with loving eyes". These follow your cursor.
export default function Eyes() {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      box.current?.querySelectorAll<HTMLElement>(".eye").forEach((eye) => {
        const r = eye.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const a = Math.atan2(dy, dx);
        const d = Math.min(r.width * 0.2, Math.hypot(dx, dy) / 12);
        const pupil = eye.firstElementChild as HTMLElement;
        pupil.style.transform = `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d}px)`;
      });
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <div className="eyes" ref={box} aria-hidden="true">
      <div className="eye"><i /></div>
      <div className="eye"><i /></div>
    </div>
  );
}
