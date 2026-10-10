"use client";
import { useEffect, useRef, useState } from "react";

const rows = [
  { n: 500, plus: true, label: "students reached", c: "var(--indigo)" },
  { n: 25, plus: true, label: "events & drives", c: "var(--crimson)" },
  { n: 40, plus: false, label: "active volunteers", c: "var(--leaf-deep)" },
  { n: 1, plus: false, label: "shared mission", c: "var(--ink)" },
];

// Numbers count up once, the first time the ledger scrolls into view.
export default function Ledger() {
  const ref = useRef<HTMLDivElement>(null);
  const [t, setT] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / 1600);
          setT(1 - Math.pow(1 - p, 4));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="ledger" ref={ref}>
      {rows.map((r) => (
        <div key={r.label} className="led" style={{ ["--c" as string]: r.c }}>
          <b>
            {Math.round(r.n * t)}
            {r.plus && "+"}
          </b>
          <span className="mono">{r.label}</span>
        </div>
      ))}
    </div>
  );
}
