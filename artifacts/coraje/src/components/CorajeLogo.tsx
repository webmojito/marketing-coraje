interface CorajeLogoProps {
  className?: string;
  height?: number;
}

// New transparent logo: 2495×792px, aspect 3.151
const ASPECT = 2495 / 792;

export function CorajeLogo({ className = '', height = 36 }: CorajeLogoProps) {
  const w = Math.round(height * ASPECT);
  return (
    <picture>
      <source srcSet="/coraje-logo-new-transparent.webp" type="image/webp" />
      <img
        src="/coraje-logo-new-transparent.png"
        alt="CORAJE Digital Marketing"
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
