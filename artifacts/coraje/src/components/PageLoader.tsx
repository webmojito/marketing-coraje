import { useEffect, useState } from 'react';

/**
 * Full-screen splash shown on initial page load.
 * Uses the CORAJE brand logo image, a gradient progress bar, then fades out.
 */
export function PageLoader() {
  const [phase, setPhase] = useState<'in' | 'visible' | 'out' | 'done'>('in');

  useEffect(() => {
    const t0 = setTimeout(() => setPhase('visible'), 80);
    const t1 = setTimeout(() => setPhase('out'),  1600);
    const t2 = setTimeout(() => setPhase('done'), 2150);
    return () => { clearTimeout(t0); clearTimeout(t1); clearTimeout(t2); };
  }, []);

  if (phase === 'done') return null;

  const opacity  = phase === 'out' ? 0 : 1;
  const duration = phase === 'out' ? '0.55s' : '0.15s';

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        background: '#000',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        opacity,
        transition: `opacity ${duration} ease`,
        pointerEvents: phase === 'out' ? 'none' : 'auto',
        userSelect: 'none',
      }}
    >
      {/* ── Brand logo ── */}
      <picture style={{ animation: 'pl-fade-up 0.65s ease 0.1s both' }}>
        <source srcSet="/coraje-splash-logo-transparent.webp" type="image/webp" />
        <img
          src="/coraje-splash-logo-transparent.png"
          alt="CORAJE – Strategia · Creatività · Risultati"
          width={1584}
          height={260}
          decoding="sync"
          style={{
            width: 'clamp(300px, 56vw, 560px)',
            height: 'auto',
            display: 'block',
            marginBottom: 30,
          }}
        />
      </picture>

      {/* ── Progress bar ── */}
      <div
        style={{
          width: 'clamp(200px, 38vw, 380px)',
          height: 2,
          background: 'rgba(255,255,255,0.10)',
          borderRadius: 2,
          overflow: 'hidden',
          animation: 'pl-fade-up 0.5s ease 0.5s both',
        }}
      >
        <div
          style={{
            height: '100%',
            width: '100%',
            background: 'linear-gradient(90deg, #FF007A 0%, #9D00FF 55%, #FF5E00 100%)',
            borderRadius: 2,
            transformOrigin: 'left center',
            animation: 'pl-bar 1.3s cubic-bezier(0.4, 0, 0.2, 1) 0.3s both',
          }}
        />
      </div>
    </div>
  );
}
