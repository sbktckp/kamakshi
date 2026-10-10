"use client";
import { useEffect, useRef, useState } from "react";
import { buildTree } from "@/lib/tree";

// Every pledge is a leaf. Demo: leaves persist in localStorage; production: a Supabase `pledges` table + realtime.

const tree = buildTree();
const BASE = 78;
const KEY = "kamakshi-leaves";
const LEAF = "M0 0C7-5 8-17 0-26-8-17-7-5 0 0Z";
const PAD = 30; // side padding so outer leaves are never clipped
const TOP = 110; // the tree starts around y=150, so the viewBox is cropped to keep it large on small screens
const PLEDGES = [
  { short: "Speak up", text: "I will speak up when I see bias." },
  { short: "Share the mic", text: "I will share the mic." },
  { short: "Listen first", text: "I will listen first." },
  { short: "Mentor", text: "I will mentor someone." },
];
const WHO = ["a first-year, CSE", "a final-year, Law", "a Kamakshi volunteer", "an alum", "a faculty ally", "a hostel warden"];
const IDLE = "Tap or hover a leaf. Every one is a promise someone made.";

export default function PledgeTree() {
  const [mine, setMine] = useState<string[]>([]);
  const [hover, setHover] = useState<string | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const [pick, setPick] = useState(0);
  const [fresh, setFresh] = useState<number | null>(null);
  const [planted, setPlanted] = useState(false);
  const svg = useRef<SVGSVGElement>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- read after mount to avoid a hydration mismatch
      if (raw) setMine(JSON.parse(raw));
    } catch {}
  }, []);

  useEffect(() => {
    if (fresh === null) return;
    const t = setTimeout(() => setFresh(null), 3000);
    return () => clearTimeout(t);
  }, [fresh]);

  const total = BASE + mine.length;
  const full = total >= tree.slots.length;

  const plant = () => {
    if (full) return;
    const text = PLEDGES[pick].text;
    const next = [...mine, text];
    setMine(next);
    setFresh(BASE + next.length - 1);
    setPlanted(true);
    setHover(null);
    setNote(`Planted. You're leaf no. ${BASE + next.length}.`);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {}
    try {
      navigator.vibrate?.(30);
    } catch {}
  };

  const share = async () => {
    const text = `“${mine[mine.length - 1]}” My pledge with Kamakshi & HeForShe, KIIT.`;
    try {
      const canShare = typeof navigator.share === "function";
      if (canShare) await navigator.share({ title: "I planted a leaf", text, url: location.origin });
      else await navigator.clipboard.writeText(`${text} ${location.origin}`);
      setNote(canShare ? "Shared. Thank you." : "Copied to your clipboard.");
    } catch {}
  };

  // Leaves near the pointer (or a dragging finger) lean away, like wind.
  const blow = (e: React.PointerEvent<SVGSVGElement>) => {
    const el = svg.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const k = (600 + PAD * 2) / r.width;
    const px = (e.clientX - r.left) * k - PAD;
    const py = (e.clientY - r.top) * k + TOP;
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
    const text = isMine ? mine[i - BASE] : `${PLEDGES[i % PLEDGES.length].text} (${WHO[i % WHO.length]})`;
    return { s, i, isMine, text };
  });
  const freshLeaf = fresh !== null ? tree.slots[fresh] : null;

  return (
    <figure className="plate">
      <div className="plate-meta mono">
        <span>Fig. 1 · The Pledge Tree</span>
        <span>
          <b key={total} className="bump">{total}</b> leaves
        </span>
      </div>

      <svg
        ref={svg}
        viewBox={`${-PAD} ${TOP} ${600 + PAD * 2} ${600 - TOP - 15}`}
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
              <circle r="22" cy="-12" fill="transparent" />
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
        {freshLeaf && (
          <g transform={`translate(${freshLeaf.x} ${freshLeaf.y - 14})`} aria-hidden="true">
            <circle className="ping" r="16" />
            <circle className="ping p2" r="16" />
          </g>
        )}
      </svg>

      <figcaption className="mono caption" aria-live="polite">{hover ?? note ?? IDLE}</figcaption>

      <div className="picker">
        <p className="mono pick-label">Plant your leaf · choose a promise</p>
        <div className="opts" role="radiogroup" aria-label="Choose your promise">
          {PLEDGES.map((p, i) => (
            <button key={p.short} role="radio" aria-checked={pick === i} className={pick === i ? "on" : ""} onClick={() => setPick(i)}>
              {p.short}
            </button>
          ))}
        </div>
        <p className="chosen">“{PLEDGES[pick].text}”</p>
        <button className="btn plant" onClick={plant} disabled={full}>
          {full ? "The tree is full" : "Plant my leaf →"}
        </button>
        {planted && (
          <button className="share mono" onClick={share}>
            Share my pledge ↗
          </button>
        )}
      </div>
    </figure>
  );
}
