interface CorajeLogoProps {
  className?: string;
  height?: number;
}

export function CorajeLogo({ className = '', height = 40 }: CorajeLogoProps) {
  const wordmarkSize = Math.round(height * 0.58);
  const subtitleSize = Math.max(7, Math.round(height * 0.155));
  const subtitleSpacing = Math.round(height * 0.04);

  return (
    <div
      className={className}
      style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'flex-start', lineHeight: 1, userSelect: 'none' }}
      aria-label="CORAJE – Strategia · Creatività · Risultati"
    >
      <span
        style={{
          fontSize: wordmarkSize,
          fontWeight: 800,
          letterSpacing: '-0.03em',
          lineHeight: 1,
          fontFamily: 'inherit',
        }}
      >
        <span style={{ color: '#ffffff' }}>CORA</span>
        <span style={{ color: '#FF007A' }}>JE</span>
      </span>
      <span
        style={{
          fontSize: subtitleSize,
          letterSpacing: `${subtitleSpacing}px`,
          color: 'rgba(255,255,255,0.55)',
          fontWeight: 500,
          marginTop: Math.round(height * 0.06),
          textTransform: 'uppercase',
          lineHeight: 1,
          whiteSpace: 'nowrap',
        }}
      >
        Strategia · Creatività · Risultati
      </span>
    </div>
  );
}
