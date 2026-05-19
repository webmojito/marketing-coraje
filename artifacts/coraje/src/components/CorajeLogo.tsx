interface CorajeLogoProps {
  className?: string;
  height?: number;
}

export function CorajeLogo({ className = '', height = 40 }: CorajeLogoProps) {
  return (
    <picture>
      <source srcSet="/coraje-logo-transparent.webp" type="image/webp" />
      <img
        src="/coraje-logo-transparent.png"
        alt="CORAJE - Strategia · Creatività · Risultati"
        width={1915}
        height={821}
        decoding="async"
        fetchPriority="high"
        className={className}
        style={{ display: 'block', height, width: 'auto' }}
      />
    </picture>
  );
}
