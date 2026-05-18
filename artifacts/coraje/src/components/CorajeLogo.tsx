interface CorajeLogoProps {
  className?: string;
  height?: number;
}

export function CorajeLogo({ className = '', height = 40 }: CorajeLogoProps) {
  const mainSize   = Math.round(height * 0.68);
  const tagSize    = Math.round(height * 0.175);
  const gap        = Math.round(height * 0.07);
  const tracking   = Math.round(height * 0.012);

  return (
    <div
      className={className}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap,
        lineHeight: 1,
        userSelect: 'none',
      }}
    >
      {/* Wordmark: CORA in white, JE in magenta→orange gradient */}
      <div
        style={{
          fontFamily: '"Plus Jakarta Sans", sans-serif',
          fontSize: mainSize,
          fontWeight: 800,
          letterSpacing: '-0.01em',
          lineHeight: 1,
          whiteSpace: 'nowrap',
        }}
      >
        <span style={{ color: '#ffffff' }}>CORA</span>
        <span
          style={{
            background: 'linear-gradient(135deg, #FF007A 0%, #FF5E00 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          JE
        </span>
      </div>

      {/* Tagline */}
      <div
        style={{
          fontFamily: '"Plus Jakarta Sans", sans-serif',
          fontSize: tagSize,
          fontWeight: 500,
          letterSpacing: tracking,
          whiteSpace: 'nowrap',
          display: 'flex',
          alignItems: 'center',
          gap: tagSize * 0.55,
          color: 'rgba(255,255,255,0.80)',
          textTransform: 'uppercase',
        }}
      >
        <span>Strategia</span>
        <span style={{ color: '#FF007A', fontWeight: 700, lineHeight: 1 }}>•</span>
        <span>Creativit&agrave;</span>
        <span style={{ color: '#FF007A', fontWeight: 700, lineHeight: 1 }}>•</span>
        <span>Risultati</span>
      </div>
    </div>
  );
}
