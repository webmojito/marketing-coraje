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
      <source
        type="image/webp"
        srcSet="/coraje-logo-240.webp 240w, /coraje-logo-480.webp 480w"
        sizes="(max-width: 768px) 120px, 240px"
      />
      <img
        src="/coraje-logo-480.webp"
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
