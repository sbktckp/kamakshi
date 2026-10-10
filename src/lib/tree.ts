// Procedural tree for the pledge plate. Deterministic (seeded) so server and client render identically.
// The trunk is a woman's silhouette (see PledgeTree); the two arms below become the branches.

export type Branch = { d: string; w: number; depth: number };
export type Slot = { x: number; y: number; r: number; s: number };

function mulberry32(a: number) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function buildTree(seed = 11) {
  const rand = mulberry32(seed);
  const branches: Branch[] = [];
  const slots: Slot[] = [];
  const MAX = 5;
  const f = (n: number) => n.toFixed(1);
  // Extents of everything drawn, so the SVG viewBox can hug the tree without clipping any branch or leaf.
  const box = { x0: 120, y0: 396, x1: 480, y1: 585 };
  const grab = (x: number, y: number, pad: number) => {
    box.x0 = Math.min(box.x0, x - pad);
    box.x1 = Math.max(box.x1, x + pad);
    box.y0 = Math.min(box.y0, y - pad);
    box.y1 = Math.max(box.y1, y + pad);
  };

  function grow(x: number, y: number, ang: number, len: number, w: number, depth: number) {
    const rad = (ang * Math.PI) / 180;
    const x2 = x + Math.sin(rad) * len;
    const y2 = y - Math.cos(rad) * len;
    const bend = (rand() - 0.5) * len * 0.4;
    const cx = (x + x2) / 2 + Math.cos(rad) * bend;
    const cy = (y + y2) / 2 + Math.sin(rad) * bend;
    branches.push({ d: `M${f(x)} ${f(y)}Q${f(cx)} ${f(cy)} ${f(x2)} ${f(y2)}`, w, depth });

    grab(x2, y2, 2);
    if (depth >= 2) {
      const s = 1 + rand() * 0.55;
      slots.push({ x: x2, y: y2, r: ang + (rand() - 0.5) * 60, s });
      grab(x2, y2, 30 * s);
    }
    if (depth >= 3 && rand() > 0.5) {
      const s = 0.7 + rand() * 0.4;
      slots.push({ x: cx, y: cy, r: ang + (rand() > 0.5 ? 50 : -50), s });
      grab(cx, cy, 30 * s);
    }
    if (depth >= MAX) return;

    const kids = depth < 2 ? 2 : rand() > 0.35 ? 2 : 3;
    for (let i = 0; i < kids; i++) {
      const side = kids === 3 ? i - 1 : i === 0 ? -1 : 1;
      const spread = side * (16 + rand() * 24) + (rand() - 0.5) * 8;
      const next = Math.max(-115, Math.min(115, ang + spread));
      grow(x2, y2, next, len * 0.78, Math.max(1.1, w * 0.66), depth + 1);
    }
  }

  grow(293, 420, -50, 100, 6.5, 0);
  grow(307, 420, 50, 100, 6.5, 0);

  for (let i = slots.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [slots[i], slots[j]] = [slots[j], slots[i]];
  }
  const m = 14;
  const view = { x: box.x0 - m, y: box.y0 - m, w: box.x1 - box.x0 + m * 2, h: box.y1 - box.y0 + m * 2 };
  return { branches, slots, view };
}
