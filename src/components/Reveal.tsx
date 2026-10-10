"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";

// kind="stamp": lands like an ink stamp (overshoot). kind="rise": gentle slide-up.
export default function Reveal({
  children,
  delay = 0,
  kind = "rise",
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  kind?: "rise" | "stamp";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${kind} ${seen ? "in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}
