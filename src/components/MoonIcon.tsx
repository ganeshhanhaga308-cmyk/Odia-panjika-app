interface MoonIconProps {
  fraction: number; // 0 = new moon, 0.5 = full moon, 1 = new moon
  size?: number;
  className?: string;
}

export function MoonIcon({ fraction, size = 18, className = '' }: MoonIconProps) {
  const r = size / 2 - 1;
  const cx = size / 2;
  const cy = size / 2;

  // Approximate illuminated crescent/gibbous arc
  const isWaxing = fraction <= 0.5;
  const normalized = isWaxing ? fraction * 2 : (1 - fraction) * 2; // 0 (new) -> 1 (full)

  if (normalized <= 0.06) {
    // New Moon (Amavasya)
    return (
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className={className}
        aria-label="New Moon"
      >
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="#292320"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
      </svg>
    );
  }

  if (normalized >= 0.94) {
    // Full Moon (Purnima)
    return (
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className={className}
        aria-label="Full Moon"
      >
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="#D4A017"
          stroke="#9A6700"
          strokeWidth="1"
        />
      </svg>
    );
  }

  // Elliptical terminator x-radius
  const rx = Math.abs(Math.cos(normalized * Math.PI)) * r;
  const sweepOuter = isWaxing ? 1 : 0;
  const sweepInner = normalized > 0.5 ? (isWaxing ? 1 : 0) : isWaxing ? 0 : 1;

  const d = [
    `M ${cx} ${cy - r}`,
    `A ${r} ${r} 0 0 ${sweepOuter} ${cx} ${cy + r}`,
    `A ${rx} ${r} 0 0 ${sweepInner} ${cx} ${cy - r}`,
    'Z',
  ].join(' ');

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={className}
      aria-label="Moon Phase"
    >
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.35"
        strokeWidth="1"
      />
      <path d={d} fill="#C68E17" />
    </svg>
  );
}
