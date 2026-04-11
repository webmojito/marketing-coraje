interface CorajeLogoProps {
  dark?: boolean;
  className?: string;
  height?: number;
}

// coraje-logo-cropped.png is 3904×1353 (ratio ≈ 2.89)
const ASPECT = 3904 / 1353;

export function CorajeLogo({ dark = false, className = '', height = 36 }: CorajeLogoProps) {
  const w = Math.round(height * ASPECT);

  // On dark backgrounds (hero/footer):
  //   Step 1 – feComponentTransfer boosts dark grays toward white
  //            while barely affecting saturated colours.
  //   Step 2 – feColorMatrix removes (near-)white pixels → background gone.
  // Result: charcoal "CORA" appears white; gradient icon & "JE" stay vivid.
  //
  // On light backgrounds (scrolled navbar):
  //   Only the white-removal matrix is applied (charcoal stays charcoal).

  const darkFilter = (
    <filter id="coraje-dk" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
      {/* Boost dark-gray pixels toward white using a steep gamma curve */}
      <feComponentTransfer result="boosted">
        <feFuncR type="gamma" amplitude="1" exponent="0.3" offset="0" />
        <feFuncG type="gamma" amplitude="1" exponent="0.3" offset="0" />
        <feFuncB type="gamma" amplitude="1" exponent="0.3" offset="0" />
      </feComponentTransfer>
      {/* Remove near-white (background) pixels */}
      <feColorMatrix in="boosted" type="matrix"
        values="1 0 0 0 0
                0 1 0 0 0
                0 0 1 0 0
               -1 -1 -1 0 2.8"
      />
    </filter>
  );

  const lightFilter = (
    <filter id="coraje-lt" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
      <feColorMatrix type="matrix"
        values="1 0 0 0 0
                0 1 0 0 0
                0 0 1 0 0
               -1 -1 -1 0 3"
      />
    </filter>
  );

  const filterId = dark ? 'coraje-lt' : 'coraje-dk';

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
          {dark ? lightFilter : darkFilter}
        </defs>
        <image
          href="/coraje-logo-cropped.png"
          x="0" y="0"
          width={w}
          height={height}
          preserveAspectRatio="xMidYMid meet"
          filter={`url(#${filterId})`}
        />
      </svg>
    </span>
  );
}
