"use client";
import { useEffect, useState } from "react";

// A stem that grows as you scroll. The leaf at its tip is the reading-progress indicator.
export default function GrowthBar() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setP(h > 0 ? Math.min(1, window.scrollY / h) : 0);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <div className="growth" aria-hidden="true">
      <div className="stem" style={{ width: `${p * 100}%` }} />
      <svg className="tip" style={{ left: `${p * 100}%`, transform: `translate(-50%,-30%) rotate(${p * 540}deg)` }} width="18" height="18" viewBox="-9 -26 18 28">
        <path d="M0 0C7-5 8-17 0-26-8-17-7-5 0 0Z" fill="var(--leaf)" stroke="var(--ink)" strokeWidth="1.5" />
      </svg>
    </div>
  );
}
