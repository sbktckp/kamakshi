"use client";
import { useEffect, useRef, useState } from "react";

// Scroll-linked text: the section is pinned and each word "inks in" as you scroll.
const TEXT =
  "Equality is not a favour. It is the *soil* everything else grows in. A campus is only as strong as its *quietest voice*, allyship is a *habit* and not a badge, and He and She are not opposites but *partners*. So we show up, we listen first, and we *plant* something every day.";

const words = TEXT.split(" ").map((w) => ({ t: w.replace(/\*/g, ""), hl: w.includes("*") }));

export default function Manifesto() {
  const ref = useRef<HTMLElement>(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    let raf = 0;
    const calc = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight)));
      setN(Math.round(p * (words.length + 4)));
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(calc);
    };
    calc();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  let hlCount = -1;
  return (
    <section ref={ref} className="manifesto">
      <div className="pin">
        <div className="wrap">
          <p className="label mono">§ 01 · Manifesto</p>
          <p className="man-text">
            {words.map((w, i) => {
              if (w.hl) hlCount++;
              return (
                <span key={i} className={`mw ${i < n ? "on" : ""} ${w.hl ? `hl hl${hlCount % 2}` : ""}`}>
                  {w.t}{" "}
                </span>
              );
            })}
          </p>
        </div>
      </div>
    </section>
  );
}
