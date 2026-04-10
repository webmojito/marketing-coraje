import { useId } from 'react';

interface LogoSvgProps {
  className?: string;
  style?: React.CSSProperties;
  'aria-label'?: string;
}

export function LogoSvg({ className, style, 'aria-label': ariaLabel = 'CORAJE' }: LogoSvgProps) {
  const uid = useId().replace(/:/g, '');
  const filterId = `logo-rm-${uid}`;

  return (
    <svg
      viewBox="0 0 6000 2050"
      className={className}
      style={style}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={ariaLabel}
    >
      <defs>
        <filter id={filterId} colorInterpolationFilters="sRGB">
          {/* Remove near-white background: pixels with avg brightness > 0.75 become transparent */}
          <feColorMatrix
            type="matrix"
            values="1 0 0 0 0
                    0 1 0 0 0
                    0 0 1 0 0
                    -2.667 -2.667 -2.667 0 6"
          />
        </filter>
      </defs>
      <image
        href="/coraje-logo-src.png"
        x="0" y="0"
        width="6000"
        height="3375"
        filter={`url(#${filterId})`}
        preserveAspectRatio="xMidYMin slice"
      />
    </svg>
  );
}
