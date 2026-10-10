"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

// The HeForShe plus assembles itself: the black "He" block slides onto the crimson "She" block.
export default function PlusCta() {
  const ref = useRef<HTMLElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setOn(true), io.disconnect()), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} className={`pluscta ${on ? "on" : ""}`}>
      <div className="wrap pc-in">
        <div>
          <p className="label mono">§ 05 · Your move</p>
          <h2>
            He for <em>She.</em>
            <br />
            She for <em>He.</em>
          </h2>
          <p className="pc-sub">One form, two minutes. Bring a friend, bring a question, bring your whole hostel floor.</p>
          <Link href="/join" className="btn">Join the movement →</Link>
        </div>
        <svg className="bigplus" viewBox="0 0 200 200" aria-hidden="true">
          <g className="she">
            <rect x="10" y="80" width="70" height="110" fill="var(--crimson)" />
            <rect x="10" y="80" width="130" height="45" fill="var(--crimson)" />
          </g>
          <g className="he">
            <rect x="90" y="10" width="45" height="110" fill="var(--ink)" />
            <rect x="90" y="75" width="100" height="45" fill="var(--ink)" />
          </g>
        </svg>
      </div>
    </section>
  );
}
