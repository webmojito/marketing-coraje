interface CorajeLogoProps {
  className?: string;
  height?: number;
}

const ASPECT = 1915 / 821;

export function CorajeLogo({ className = '', height = 40 }: CorajeLogoProps) {
  const w = Math.round(height * ASPECT);
  return (
    <picture>
      <img
        src="/coraje-logo-new.png"
        alt="CORAJE — Strategia · Creatività · Risultati"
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
