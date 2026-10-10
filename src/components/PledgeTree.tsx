"use client";
import { useEffect, useRef, useState } from "react";
import { buildTree } from "@/lib/tree";

// Every pledge is a leaf. Demo: leaves persist in localStorage; production: a Supabase `pledges` table + realtime.

const tree = buildTree();
const v = tree.view;
const BASE = 78;
const KEY = "kamakshi-leaves";
const LEAF = "M0 0C7-5 8-17 0-26-8-17-7-5 0 0Z";
const PLEDGES = [
  { short: "Speak up", text: "I will speak up when I see bias." },
  { short: "Share the mic", text: "I will share the mic." },
  { short: "Listen first", text: "I will listen first." },
  { short: "Mentor", text: "I will mentor someone." },
];
const WHO = ["a first-year, CSE", "a final-year, Law", "a Kamakshi volunteer", "an alum", "a faculty ally", "a hostel warden"];
const IDLE = "Tap or hover a leaf. Every one is a promise someone made.";
const MAX_MINE = 5; // per device, so one visitor can't fill the tree

// Green community leaves grow in first. Leaves you planted on an earlier visit follow them.
// A leaf you plant right now has no delay, so it pops the moment you tap.
const leafDelay = (i: number, restored: number) => {
  if (i < BASE) return 2.1 + i * 0.035;
  if (i - BASE < restored) return 2.1 + BASE * 0.035 + 0.5 + (i - BASE) * 0.25;
  return 0;
};

export default function PledgeTree() {
  const [mine, setMine] = useState<string[]>([]);
  const [hover, setHover] = useState<string | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const [pick, setPick] = useState(0);
  const [fresh, setFresh] = useState<number | null>(null);
  const [planted, setPlanted] = useState(false);
  const [restored, setRestored] = useState(0); // leaves loaded from storage: they grow in AFTER the community's
  const svg = useRef<SVGSVGElement>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const saved: string[] = JSON.parse(raw).slice(0, MAX_MINE);
        // eslint-disable-next-line react-hooks/set-state-in-effect -- read after mount to avoid a hydration mismatch
        setMine(saved);
        setRestored(saved.length);
      }
    } catch {}
  }, []);

  useEffect(() => {
    if (fresh === null) return;
    const t = setTimeout(() => setFresh(null), 3000);
    return () => clearTimeout(t);
  }, [fresh]);

  const total = BASE + mine.length;
  const full = total >= tree.slots.length;
  const maxed = mine.length >= MAX_MINE;

  const clear = () => {
    setMine([]);
    setRestored(0);
    setPlanted(false);
    setFresh(null);
    setNote("Your leaves were removed.");
    try {
      localStorage.removeItem(KEY);
    } catch {}
  };

  const plant = () => {
    if (full || maxed) return;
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
    const k = v.w / r.width;
    const px = (e.clientX - r.left) * k + v.x;
    const py = (e.clientY - r.top) * k + v.y;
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
      <p className="legend mono" aria-hidden="true">
        <span><i className="dot g" /> community</span>
        <span><i className="dot r" /> yours{mine.length > 0 ? ` (${mine.length})` : ""}</span>
      </p>

      <svg
        ref={svg}
        viewBox={`${v.x.toFixed(0)} ${v.y.toFixed(0)} ${v.w.toFixed(0)} ${v.h.toFixed(0)}`}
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
                    style={{ animationDelay: `${leafDelay(i, restored)}s` }}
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
        <button className="btn plant" onClick={plant} disabled={full || maxed}>
          {full ? "The tree is full" : maxed ? `You've planted ${MAX_MINE} leaves` : "Plant my leaf →"}
        </button>
        {maxed && <p className="mono maxnote">That&apos;s your limit. Share it and invite a friend to plant theirs.</p>}
        {planted && (
          <button className="share mono" onClick={share}>
            Share my pledge ↗
          </button>
        )}
        {mine.length > 0 && (
          <button className="clear mono" onClick={clear}>
            Remove my leaves
          </button>
        )}
      </div>
    </figure>
  );
}
