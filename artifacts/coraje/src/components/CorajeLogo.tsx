interface CorajeLogoProps {
  dark?: boolean;
  className?: string;
  height?: number;
}

// coraje-logo-cropped.png is 3904×1353 (ratio ≈ 2.89)
const ASPECT = 3904 / 1353;

export function CorajeLogo({ dark = false, className = '', height = 36 }: CorajeLogoProps) {
  const w = Math.round(height * ASPECT);

  // SVG feColorMatrix: removes white background making logo transparent.
  // Works perfectly on light backgrounds where charcoal text is legible.
  const svgWithFilter = (
    <svg
      viewBox={`0 0 ${w} ${height}`}
      width={w}
      height={height}
      aria-label="CORAJE"
      role="img"
      style={{ display: 'block' }}
    >
      <defs>
        <filter id="coraje-rm-white" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feColorMatrix
            type="matrix"
            values="1 0 0 0 0
                    0 1 0 0 0
                    0 0 1 0 0
                   -1 -1 -1 0 3"
          />
        </filter>
      </defs>
      <image
        href="/coraje-logo-cropped.png"
        x="0" y="0"
        width={w}
        height={height}
        preserveAspectRatio="xMidYMid meet"
        filter="url(#coraje-rm-white)"
      />
    </svg>
  );

  // On light backgrounds (scrolled navbar): filter removes white → perfect
  if (dark) {
    return <span className={className} style={{ display: 'inline-flex', alignItems: 'center' }}>{svgWithFilter}</span>;
  }

  // On dark backgrounds (hero / footer): white pill so charcoal "CORA" stays legible
  return (
    <span
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        background: 'rgba(255,255,255,0.93)',
        borderRadius: 8,
        padding: '3px 10px 3px 6px',
      }}
    >
      <img
        src="/coraje-logo-cropped.png"
        alt="CORAJE"
        width={w}
        height={height}
        decoding="async"
        style={{ display: 'block' }}
      />
    </span>
  );
}
