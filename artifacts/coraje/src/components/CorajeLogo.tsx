interface CorajeLogoProps {
  className?: string;
  height?: number;
}

// Ratio: 3904 × 1353 ≈ 2.89
const ASPECT = 3904 / 1353;

export function CorajeLogo({ className = '', height = 36 }: CorajeLogoProps) {
  const w = Math.round(height * ASPECT);
  return (
    <picture>
      <source srcSet="/coraje-logo-cropped.webp" type="image/webp" />
      <img
        src="/coraje-logo-cropped.png"
        alt="CORAJE"
        width={w}
        height={height}
        decoding="async"
        fetchPriority="high"
        className={className}
        style={{ display: 'block', width: w, height, mixBlendMode: 'multiply' }}
      />
    </picture>
  );
}
