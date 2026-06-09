import { useEffect, useState } from 'react';

/**
 * Full-screen splash screen shown on initial page load.
 * Renders a black overlay with the CORAJE logo and an animated gradient
 * progress bar, then fades out after ~1.5 s and unmounts.
 */
export function PageLoader() {
  const [phase, setPhase] = useState<'in' | 'visible' | 'out' | 'done'>('in');

  useEffect(() => {
    /* 80 ms → 'visible' (tiny delay so the 'in' fade has already started) */
    const t0 = setTimeout(() => setPhase('visible'), 80);
    /* 1 500 ms → begin fade-out */
    const t1 = setTimeout(() => setPhase('out'),  1500);
    /* 2 050 ms → unmount */
    const t2 = setTimeout(() => setPhase('done'), 2050);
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
        gap: 0,
        opacity,
        transition: `opacity ${duration} ease`,
        pointerEvents: phase === 'out' ? 'none' : 'auto',
        userSelect: 'none',
      }}
    >
      {/* ── "C" mark — same SVG as the favicon, scaled up ── */}
      <svg
        viewBox="0 0 100 100"
        width={68}
        height={68}
        style={{ marginBottom: 18, overflow: 'visible' }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="pl-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor="#FF007A" />
            <stop offset="100%" stopColor="#9D00FF" />
          </linearGradient>
        </defs>
        <path
          d="M 76 65 A 30 30 0 1 1 76 35"
          stroke="url(#pl-grad)"
          strokeWidth="14"
          fill="none"
          strokeLinecap="round"
          style={{ animation: 'pl-draw 0.9s ease 0.05s both' }}
        />
      </svg>

      {/* ── Wordmark ── */}
      <div style={{ textAlign: 'center', fontFamily: 'inherit', lineHeight: 1 }}>
        <div
          style={{
            color: '#fff',
            fontSize: 26,
            fontWeight: 800,
            letterSpacing: '0.38em',
            animation: 'pl-fade-up 0.6s ease 0.2s both',
          }}
        >
          CORAJE
        </div>
        <div
          style={{
            color: 'rgba(255,255,255,0.40)',
            fontSize: 9,
            fontWeight: 600,
            letterSpacing: '0.22em',
            marginTop: 7,
            animation: 'pl-fade-up 0.6s ease 0.38s both',
          }}
        >
          DIGITAL MARKETING &amp; LEAD GENERATION
        </div>
      </div>

      {/* ── Progress bar ── */}
      <div
        style={{
          marginTop: 26,
          width: 148,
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
            animation: 'pl-bar 1.2s cubic-bezier(0.4, 0, 0.2, 1) 0.3s both',
          }}
        />
      </div>
    </div>
  );
}
