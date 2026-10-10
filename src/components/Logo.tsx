export function Mark({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <rect x="4" y="16" width="14" height="22" fill="var(--crimson)" />
      <rect x="4" y="16" width="26" height="9" fill="var(--crimson)" />
      <rect x="18" y="2" width="9" height="22" fill="var(--ink)" />
      <rect x="18" y="15" width="19" height="9" fill="var(--ink)" />
    </svg>
  );
}
