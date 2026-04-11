interface CorajeLogoProps {
  dark?: boolean;
  className?: string;
  height?: number;
}

export function CorajeLogo({ dark = false, className = '', height = 36 }: CorajeLogoProps) {
  const id = dark ? 'lg-d' : 'lg-l';
  const textColor = dark ? '#2d3748' : '#ffffff';

  return (
    <svg
      viewBox="0 0 220 54"
      height={height}
      width={Math.round(height * (220 / 54))}
      aria-label="CORAJE"
      role="img"
      className={className}
      style={{ display: 'block' }}
    >
      <defs>
        <linearGradient id={`${id}-icon`} x1="10%" y1="90%" x2="90%" y2="10%">
          <stop offset="0%"   stopColor="#9D00FF" />
          <stop offset="40%"  stopColor="#FF007A" />
          <stop offset="80%"  stopColor="#FF5E00" />
          <stop offset="100%" stopColor="#FFAA00" />
        </linearGradient>
        <linearGradient id={`${id}-je`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%"   stopColor="#FF007A" />
          <stop offset="100%" stopColor="#FF5E00" />
        </linearGradient>
      </defs>

      {/* ── Icon group ── */}
      <g transform="translate(1,1)">
        {/* Main swirl body: large arc sweeping from bottom-left to top-right */}
        <path
          d="M 26 48
             C 10 48, 2 38, 2 26
             C 2 12, 12 2, 26 2
             C 34 2, 40 6, 44 12
             L 38 16
             C 35 11, 31 8, 26 8
             C 16 8, 8 16, 8 26
             C 8 36, 15 42, 26 42
             C 33 42, 37 38, 39 33
             L 26 33
             L 26 27
             L 46 27
             C 45 36, 38 48, 26 48 Z"
          fill={`url(#${id}-icon)`}
        />
        {/* Arrow shaft going up-right from top of circle */}
        <line
          x1="36" y1="18"
          x2="50" y2="4"
          stroke={`url(#${id}-icon)`}
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        {/* Arrow head */}
        <polygon
          points="50,0 56,12 44,10"
          fill={`url(#${id}-icon)`}
        />
      </g>

      {/* ── CORA (charcoal or white) ── */}
      <text
        x="68"
        y="40"
        fontFamily="Inter, system-ui, sans-serif"
        fontWeight="800"
        fontSize="34"
        letterSpacing="-0.5"
        fill={textColor}
      >
        CORA
      </text>

      {/* ── JE (gradient) ── */}
      <text
        x="163"
        y="40"
        fontFamily="Inter, system-ui, sans-serif"
        fontWeight="800"
        fontSize="34"
        letterSpacing="-0.5"
        fill={`url(#${id}-je)`}
      >
        JE
      </text>
    </svg>
  );
}
