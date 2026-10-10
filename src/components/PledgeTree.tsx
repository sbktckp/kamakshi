"use client";
import { useEffect, useRef, useState } from "react";
import { buildTree } from "@/lib/tree";

// Every pledge is a leaf. Demo: leaves persist in localStorage; production: a Supabase `pledges` table + realtime.

const tree = buildTree();
const BASE = 78;
const KEY = "kamakshi-leaves";
const LEAF = "M0 0C7-5 8-17 0-26-8-17-7-5 0 0Z";
const PLEDGES = [
  "I will speak up when I see bias.",
  "I will share the mic.",
  "I will listen first.",
  "I will mentor someone.",
];
const WHO = ["a first-year, CSE", "a final-year, Law", "a Kamakshi volunteer", "an alum", "a faculty ally", "a hostel warden"];
const IDLE = "Touch or hover a leaf. Every one is a promise someone made.";

export default function PledgeTree() {
  const [mine, setMine] = useState<string[]>([]);
  const [hover, setHover] = useState<string | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const svg = useRef<SVGSVGElement>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- read after mount to avoid a hydration mismatch
      if (raw) setMine(JSON.parse(raw));
    } catch {}
  }, []);

  const total = BASE + mine.length;
  const full = total >= tree.slots.length;

  const plant = (text: string) => {
    if (full) return;
    const next = [...mine, text];
    setMine(next);
    setNote(`Planted: “${text}” You're leaf no. ${BASE + next.length}.`);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {}
  };

  // Leaves near the pointer (or a dragging finger) lean away, like wind.
  const blow = (e: React.PointerEvent<SVGSVGElement>) => {
    const el = svg.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const k = 600 / r.width;
    const px = (e.clientX - r.left) * k;
    const py = (e.clientY - r.top) * k;
    el.querySelectorAll<SVGGElement>("g[data-leaf]").forEach((g) => {
      const dx = Number(g.dataset.x) - px;
      const dy = Number(g.dataset.y) - py;
      const d = Math.hypot(dx, dy);
      const w = d < 90 ? Math.sign(dx || 1) * (1 - d / 90) * 40 : 0;
      (g.firstElementChild?.nextElementSibling as SVGGElement | null)?.style.setProperty("--w", `${w}deg`);
    });
  };
  const calm = () => {
    svg.current?.querySelectorAll<SVGGElement>(".wind").forEach((g) => g.style.setProperty("--w", "0deg"));
  };

  const leaves = tree.slots.slice(0, total).map((s, i) => {
    const isMine = i >= BASE;
    const text = isMine ? mine[i - BASE] : `${PLEDGES[i % PLEDGES.length]} (${WHO[i % WHO.length]})`;
    return { s, i, isMine, text };
  });

  return (
    <figure className="plate">
      <div className="plate-meta mono">
        <span>Fig. 1 · The Pledge Tree</span>
        <span>
          <b>{total}</b> leaves
        </span>
      </div>

      <svg
        ref={svg}
        viewBox="0 0 600 600"
        role="img"
        aria-label="A tree shaped like a woman, her arms branching into leaves. Each leaf is a pledge."
        onPointerMove={blow}
        onPointerLeave={calm}
      >
        <path className="ground" d="M120 580Q300 520 480 580Z" />
        <g>
          {tree.branches.map((b, i) => (
            <path
              key={i}
              className="br"
              pathLength={1}
              d={b.d}
              strokeWidth={b.w}
              style={{ ["--d" as string]: `${0.25 + b.depth * 0.32 + (i % 5) * 0.03}s` }}
            />
          ))}
        </g>
        <path className="body" d="M283 580C289 530 277 480 285 442 287 428 291 419 300 416 309 419 313 428 315 442 323 480 311 530 317 580Z" />
        <circle className="head" cx="300" cy="396" r="13" />
        <g>
          {leaves.map(({ s, i, isMine, text }) => (
            <g
              key={i}
              transform={`translate(${s.x.toFixed(1)} ${s.y.toFixed(1)}) rotate(${s.r.toFixed(0)}) scale(${s.s.toFixed(2)})`}
              data-leaf=""
              data-x={s.x}
              data-y={s.y}
              onMouseEnter={() => setHover(isMine ? `Yours: ${text}` : text)}
              onMouseLeave={() => setHover(null)}
              onClick={() => setHover(isMine ? `Yours: ${text}` : text)}
            >
              <circle r="20" cy="-12" fill="transparent" />
              <g className="wind">
                <g className="sway" style={{ animationDelay: `${(i % 7) * -0.9}s` }}>
                  <path
                    className={`leaf ${isMine ? "mine" : i % 3 === 0 ? "leaf-b" : ""}`}
                    d={LEAF}
                    style={{ animationDelay: isMine ? "0s" : `${2.1 + i * 0.035}s` }}
                  />
                </g>
              </g>
            </g>
          ))}
        </g>
      </svg>

      <figcaption className="mono caption" aria-live="polite">{hover ?? note ?? IDLE}</figcaption>

      <div className="pledges">
        <span className="mono">Plant your leaf →</span>
        {PLEDGES.map((p) => (
          <button key={p} onClick={() => plant(p)} disabled={full}>
            {p}
          </button>
        ))}
      </div>
    </figure>
  );
}
