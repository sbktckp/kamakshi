// A slowly rotating "Free · Take one" seal, like a sticker slapped on a zine cover.
export default function Sticker() {
  return (
    <div className="sticker" aria-hidden="true">
      <svg viewBox="0 0 200 200">
        <defs>
          <path id="ring" d="M100 100m-74 0a74 74 0 1 1 148 0a74 74 0 1 1-148 0" />
        </defs>
        <circle cx="100" cy="100" r="98" fill="var(--leaf)" stroke="var(--ink)" strokeWidth="3" />
        <g className="spin">
          <text fontFamily="var(--font-mono)" fontSize="15.5" letterSpacing="3.2" fill="var(--ink)">
            <textPath href="#ring">FREE · TAKE ONE · FREE · TAKE ONE · FREE · TAKE ONE ·</textPath>
          </text>
        </g>
        <path d="M100 62v76M62 100h76" stroke="var(--ink)" strokeWidth="14" strokeLinecap="square" />
        <path d="M100 100l-24 24" stroke="var(--crimson)" strokeWidth="14" strokeLinecap="square" />
      </svg>
    </div>
  );
}
