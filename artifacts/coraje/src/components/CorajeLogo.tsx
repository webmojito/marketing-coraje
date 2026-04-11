interface CorajeLogoProps {
  className?: string;
  height?: number;
}

// Transparent-background logo — no mix-blend-mode needed on any background.
// Original size: 3904 × 1353 (aspect 2.89), trimmed WebP may vary slightly.
const ASPECT = 3904 / 1353;

export function CorajeLogo({ className = '', height = 36 }: CorajeLogoProps) {
  const w = Math.round(height * ASPECT);
  return (
    <picture>
      <source srcSet="/coraje-logo-transparent.webp" type="image/webp" />
      <img
        src="/coraje-logo-transparent.png"
        alt="CORAJE"
        width={w}
        height={height}
        decoding="async"
        fetchPriority="high"
        className={className}
        style={{ display: 'block', width: w, height }}
      />
    </picture>
  );
}
