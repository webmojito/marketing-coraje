interface CorajeLogoProps {
  dark?: boolean;
  className?: string;
  height?: number;
}

// coraje-logo-cropped.png is 3904×1353 (ratio 2.89)
const ASPECT = 3904 / 1353;

export function CorajeLogo({ dark = false, className = '', height = 36 }: CorajeLogoProps) {
  const w = Math.round(height * ASPECT);

  const img = (
    <img
      src="/coraje-logo-cropped.png"
      alt="CORAJE"
      width={w}
      height={height}
      decoding="async"
      fetchPriority="high"
      style={{ display: 'block' }}
    />
  );

  if (!dark) {
    // On dark backgrounds (hero navbar + footer): wrap in a white pill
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
        {img}
      </span>
    );
  }

  // On light backgrounds (scrolled navbar): just the image
  return (
    <span className={className} style={{ display: 'inline-flex', alignItems: 'center' }}>
      {img}
    </span>
  );
}
