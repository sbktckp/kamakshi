import { useId } from "react";
import Image from "next/image";
import type { Scene } from "@/lib/data";

// Hand-built riso-style scenes in the four inks. They stand in for photographs:
// pass `src` (a file in /public) and the real photo replaces the illustration.

const LEAF = "M0 0C7-5 8-17 0-26-8-17-7-5 0 0Z";
const serif = { fontFamily: "var(--font-serif)", fontStyle: "italic", fontWeight: 700 } as const;
const mono = { fontFamily: "var(--font-mono)", fontWeight: 500 } as const;

function Person({ x, y, s = 1, c, h = "var(--paper)", up = false }: { x: number; y: number; s?: number; c: string; h?: string; up?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke="var(--ink)" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
      {up && <path d="M-14 -22L-28 -50M14 -22L28 -50" fill="none" strokeWidth="6" />}
      <path d="M-17 0C-17 -24 -11 -29 0 -29C11 -29 17 -24 17 0Z" fill={c} />
      <circle cy="-41" r="11" fill={h} />
    </g>
  );
}

const Leaf = ({ x, y, r = 0, s = 1, c }: { x: number; y: number; r?: number; s?: number; c: string }) => (
  <path d={LEAF} fill={c} stroke="var(--ink)" strokeWidth="2" transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} />
);

const BG: Record<Scene, string> = {
  mic: "var(--crimson)",
  circle: "var(--indigo)",
  shield: "var(--leaf)",
  tree: "var(--leaf)",
  panel: "var(--ink)",
  march: "var(--indigo)",
  workshop: "var(--leaf)",
};

export default function Art({ scene, tone, crop = false, label }: { scene: Scene; tone?: string; crop?: boolean; label?: string }) {
  const id = useId().replace(/:/g, "");
  const bg = tone ?? BG[scene];
  return (
    <svg
      className="art"
      viewBox={crop ? "70 30 300 195" : "0 0 400 260"}
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={label ?? `Illustration: ${scene}`}
    >
      <defs>
        <pattern id={`h${id}`} width="9" height="9" patternUnits="userSpaceOnUse">
          <circle cx="4.5" cy="4.5" r="1.7" fill="var(--ink)" opacity="0.28" />
        </pattern>
      </defs>
      <rect width="400" height="260" fill={bg} />

      {scene === "mic" && (
        <g>
          <circle cx="300" cy="125" r="102" fill="var(--indigo)" />
          <rect y="180" width="400" height="80" fill={`url(#h${id})`} />
          <g fill="none" stroke="var(--paper)" strokeWidth="6" strokeLinecap="round" opacity="0.9">
            <path d="M246 100a42 42 0 0 0 0 62" />
            <path d="M226 84a68 68 0 0 0 0 94" />
            <path d="M206 68a94 94 0 0 0 0 126" />
          </g>
          <g stroke="var(--ink)" strokeWidth="3">
            <rect x="296" y="176" width="8" height="60" fill="var(--ink)" />
            <rect x="268" y="232" width="64" height="12" fill="var(--ink)" />
            <rect x="270" y="56" width="60" height="112" rx="30" fill="var(--paper)" />
            <rect x="283" y="164" width="34" height="16" fill="var(--leaf)" />
          </g>
          <g stroke="var(--ink)" strokeWidth="2" opacity="0.45">
            {[84, 98, 112, 126, 140].map((y) => <path key={y} d={`M282 ${y}H318`} />)}
          </g>
          <Person x={58} y={256} s={1.55} c="var(--leaf)" />
          <Person x={120} y={256} s={1.3} c="var(--paper)" h="var(--paper)" />
          <Person x={178} y={256} s={1.15} c="var(--ink)" />
          <g transform="translate(28 22)">
            <path d="M0 8Q0 0 8 0H112Q120 0 120 8V40Q120 48 112 48H36L22 64L24 48H8Q0 48 0 40Z" fill="var(--leaf)" stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />
            <text x="14" y="31" fontSize="19" fill="var(--ink)" style={serif}>I hear you.</text>
          </g>
        </g>
      )}

      {scene === "circle" && (
        <g>
          <circle cx="200" cy="140" r="118" fill="var(--crimson)" />
          <rect y="190" width="400" height="70" fill={`url(#h${id})`} />
          <ellipse cx="200" cy="198" rx="150" ry="34" fill="var(--paper)" stroke="var(--ink)" strokeWidth="3" opacity="0.92" />
          <g transform="translate(200 188) scale(3.2)">
            <path d={LEAF} fill="var(--leaf)" stroke="var(--ink)" strokeWidth="1.1" />
          </g>
          {Array.from({ length: 8 }, (_, i) => {
            const a = (i / 8) * Math.PI * 2 + 0.4;
            return { x: 200 + Math.cos(a) * 138, y: 196 + Math.sin(a) * 52, i };
          })
            .sort((p, q) => p.y - q.y)
            .map(({ x, y, i }) => (
              <Person key={i} x={x} y={y + 22} s={0.85 + (y - 140) / 220} c={["var(--leaf)", "var(--paper)", "var(--ink)", "var(--leaf)"][i % 4]} up={i % 3 === 0} />
            ))}
        </g>
      )}

      {scene === "shield" && (
        <g>
          <circle cx="200" cy="130" r="104" fill="var(--paper)" opacity="0.55" />
          <rect y="190" width="400" height="70" fill={`url(#h${id})`} />
          <path d="M200 30L282 58V136C282 186 244 212 200 232C156 212 118 186 118 136V58Z" fill="var(--ink)" />
          <path d="M200 46L268 69V135C268 176 238 197 200 214C162 197 132 176 132 135V69Z" fill="var(--indigo)" stroke="var(--paper)" strokeWidth="4" />
          <rect x="190" y="88" width="20" height="82" fill="var(--paper)" stroke="var(--ink)" strokeWidth="2.5" />
          <rect x="159" y="119" width="82" height="20" fill="var(--paper)" stroke="var(--ink)" strokeWidth="2.5" />
          <rect x="190" y="119" width="20" height="20" fill="var(--crimson)" />
          <Person x={60} y={256} s={1.45} c="var(--indigo)" up />
          <Person x={342} y={256} s={1.45} c="var(--crimson)" up />
        </g>
      )}

      {scene === "tree" && (
        <g>
          <circle cx="200" cy="110" r="100" fill="var(--paper)" opacity="0.5" />
          <rect y="196" width="400" height="64" fill={`url(#h${id})`} />
          <path d="M60 244Q200 196 340 244Z" fill="var(--ink)" />
          <g fill="none" stroke="var(--indigo)" strokeWidth="9" strokeLinecap="round">
            <path d="M200 150Q150 130 108 72" />
            <path d="M200 150Q250 130 292 72" />
            <path d="M150 128Q150 90 182 52" strokeWidth="6" />
            <path d="M250 128Q250 90 218 52" strokeWidth="6" />
            <path d="M126 98Q92 92 72 104" strokeWidth="5" />
            <path d="M274 98Q308 92 328 104" strokeWidth="5" />
          </g>
          {[[108, 72], [292, 72], [182, 52], [218, 52], [72, 104], [328, 104], [150, 100], [250, 100]].flatMap(([x, y], k) =>
            [-70, -35, 0, 35, 70].map((r, j) => (
              <Leaf key={`${k}-${j}`} x={x} y={y} r={r + (k % 2 ? 10 : -10)} s={1.1} c={(k + j) % 3 === 0 ? "var(--crimson)" : "var(--paper)"} />
            )),
          )}
          <path d="M186 245C190 205 184 180 190 160 191 152 195 148 200 147 205 148 209 152 210 160 216 180 210 205 214 245Z" fill="var(--indigo)" stroke="var(--ink)" strokeWidth="3" />
          <circle cx="200" cy="136" r="11" fill="var(--indigo)" stroke="var(--ink)" strokeWidth="3" />
        </g>
      )}

      {scene === "panel" && (
        <g>
          <path d="M165 0H235L340 232H60Z" fill="var(--paper)" opacity="0.14" />
          <rect x="56" y="26" width="288" height="38" fill="var(--crimson)" stroke="var(--paper)" strokeWidth="3" />
          <text x="200" y="52" textAnchor="middle" fontSize="17" letterSpacing="3" fill="var(--paper)" style={mono}>BREAK THE BIAS</text>
          <rect y="214" width="400" height="46" fill="var(--indigo)" />
          <rect y="214" width="400" height="46" fill={`url(#h${id})`} />
          {[[88, "var(--leaf)"], [160, "var(--paper)"], [240, "var(--crimson)"], [312, "var(--paper)"]].map(([x, c], i) => (
            <g key={i}>
              <path d={`M${Number(x) + 30} 150V214`} stroke="var(--paper)" strokeWidth="3" />
              <circle cx={Number(x) + 30} cy="148" r="5" fill="var(--paper)" />
              <Person x={Number(x)} y={226} s={1.35} c={String(c)} h={i % 2 ? "var(--paper)" : "var(--leaf)"} />
            </g>
          ))}
        </g>
      )}

      {scene === "march" && (
        <g>
          <circle cx="320" cy="92" r="72" fill="var(--leaf)" />
          <rect y="198" width="400" height="62" fill={`url(#h${id})`} />
          <path d="M0 232H400" stroke="var(--paper)" strokeWidth="3" strokeDasharray="14 12" />
          {[
            [48, "var(--crimson)", "HE+SHE", 128],
            [118, "var(--paper)", "EQUAL", 112],
            [188, "var(--leaf)", "LISTEN", 134],
            [258, "var(--paper)", "RESPECT", 116],
            [330, "var(--crimson)", "WE", 130],
          ].map(([x, c, t, top], i) => (
            <g key={i}>
              <path d={`M${x} 230V${top}`} stroke="var(--ink)" strokeWidth="4" />
              <rect x={Number(x) - 29} y={Number(top) - 34} width="58" height="34" fill={i % 2 ? "var(--paper)" : "var(--crimson)"} stroke="var(--ink)" strokeWidth="3" />
              <text x={x} y={Number(top) - 12} textAnchor="middle" fontSize="10" fill={i % 2 ? "var(--ink)" : "var(--paper)"} style={mono}>{t}</text>
              <Person x={Number(x)} y={254} s={1.2} c={String(c)} up={i === 2} />
            </g>
          ))}
        </g>
      )}

      {scene === "workshop" && (
        <g>
          <circle cx="92" cy="104" r="76" fill="var(--crimson)" />
          <circle cx="318" cy="84" r="46" fill="var(--paper)" opacity="0.6" />
          <rect x="30" y="196" width="340" height="44" rx="8" fill="var(--ink)" stroke="var(--ink)" strokeWidth="3" />
          <path d="M44 218H356" stroke="var(--paper)" strokeWidth="3" strokeDasharray="10 8" />
          <g stroke="var(--ink)" strokeWidth="3" fill="none" strokeLinecap="round">
            <path d="M150 90l-8-18M162 82l2-20M174 90l12-14" stroke="var(--paper)" />
            <path d="M232 90l8-18M244 82l-2-20M256 90l-12-14" stroke="var(--paper)" />
          </g>
          <Person x={120} y={206} s={1.55} c="var(--indigo)" up />
          <Person x={286} y={206} s={1.55} c="var(--crimson)" up />
          <Person x={204} y={214} s={1.7} c="var(--paper)" h="var(--paper)" />
        </g>
      )}
    </svg>
  );
}

// Photo if you have one, illustration if you don't.
export function Cover({ scene, src, alt, tone, crop }: { scene: Scene; src?: string; alt: string; tone?: string; crop?: boolean }) {
  if (src) return <Image src={src} alt={alt} fill sizes="(max-width: 700px) 100vw, 50vw" style={{ objectFit: "cover" }} />;
  return <Art scene={scene} tone={tone} crop={crop} label={alt} />;
}
