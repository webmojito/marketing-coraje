interface CorajeLogoProps {
  className?: string;
  height?: number;
}

// coraje-logo-cropped.png is 3904×1353 (ratio ≈ 2.89)
const ASPECT = 3904 / 1353;

export function CorajeLogo({ className = '', height = 36 }: CorajeLogoProps) {
  const w = Math.round(height * ASPECT);

  // feColorMatrix removes the white background of the PNG.
  // The logo's original colours (charcoal "CORA", gradient icon & "JE")
  // are preserved exactly — identical look on both dark and light navbars.
  return (
    <span className={className} style={{ display: 'inline-flex', alignItems: 'center' }}>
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
    </span>
  );
}
