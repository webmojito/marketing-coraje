import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";

const NUM_STARS        = 200;
const NUM_STARS_MOBILE = 60;
const BASE_SPEED       = 3.5;

type Star = { x: number; y: number; z: number; pz: number };
function mkStar(W: number, H: number): Star {
  return { x: (Math.random()-0.5)*W*2.5, y: (Math.random()-0.5)*H*2.5, z: Math.random()*W, pz: 0 };
}

const SUBTITLE        = "DIGITAL MARKETING & LEAD GENERATION";
const SCRAMBLE_CHARS  = "abcdefghijklmnopqrstuvwxyz0123456789@#$!?";

function ScrambleWord({ text, startDelay, gradient }: { text: string; startDelay: number; gradient: boolean }) {
  const [display, setDisplay] = useState('');
  const [visible, setVisible] = useState(false);
  const tickRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    let frame = 0;
    const totalFrames = 16;

    const t = setTimeout(() => {
      setVisible(true);
      tickRef.current = setInterval(() => {
        frame++;
        const lockedAt = Math.floor((frame / totalFrames) * text.length);
        const next = text
          .split('')
          .map((ch, i) =>
            i < lockedAt
              ? ch
              : SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]
          )
          .join('');
        setDisplay(next);
        if (frame >= totalFrames) {
          if (tickRef.current) clearInterval(tickRef.current);
          setDisplay(text);
        }
      }, 30);
    }, startDelay);

    return () => {
      clearTimeout(t);
      if (tickRef.current) clearInterval(tickRef.current);
    };
  }, [text, startDelay]);

  return (
    <span
      className={`inline-block ${gradient ? 'gradient-text-shimmer' : 'text-white'}`}
      style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.15s ease' }}
    >
      {display}
    </span>
  );
}

export function Hero() {
  const canvasRef   = useRef<HTMLCanvasElement>(null);
  const starsRef    = useRef<Star[]>([]);
  const frameRef    = useRef(0);
  const mouseRef    = useRef({ x: 0, y: 0 });
  const smoothRef   = useRef({ x: 0, y: 0 });
  const btnRef      = useRef<HTMLButtonElement>(null);

  /* DOM refs — updated directly to avoid re-renders */
  const orb1Ref     = useRef<HTMLDivElement>(null);
  const orb2Ref     = useRef<HTMLDivElement>(null);
  const orb3Ref     = useRef<HTMLDivElement>(null);
  const contentRef  = useRef<HTMLDivElement>(null);
  const btnWrapRef  = useRef<HTMLDivElement>(null);

  const [isMobile, setIsMobile] = useState(false);
  const [typeIdx,  setTypeIdx]  = useState(0);
  const [btnHover, setBtnHover] = useState(false);
  const reducedMotion = useRef(
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  /* ── Mobile detection ── */
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  /* ── Mouse + magnetic button — direct DOM update, no setState ── */
  useEffect(() => {
    if (isMobile || reducedMotion.current) return;
    const onMove = (e: MouseEvent) => {
      mouseRef.current = {
        x: (e.clientX / window.innerWidth  - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      };
      /* Magnetic CTA */
      const btn = btnRef.current;
      if (btn && btnWrapRef.current) {
        const r = btn.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top  + r.height / 2);
        const dist = Math.sqrt(dx*dx + dy*dy);
        const mx = dist < 160 ? dx*(1-dist/160)*0.42 : 0;
        const my = dist < 160 ? dy*(1-dist/160)*0.42 : 0;
        btnWrapRef.current.style.transform =
          `translateZ(80px) translate(${mx}px,${my}px)`;
      }
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [isMobile]);

  /* ── Starfield canvas ── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    // Skip canvas animation entirely on mobile — saves RAF loop + GPU paint
    if (isMobile) {
      canvas.style.display = 'none';
      return;
    }
    if (reducedMotion.current) {
      canvas.style.display = 'none';
      return;
    }
    canvas.style.display = '';
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      starsRef.current = Array.from({ length: NUM_STARS }, () => mkStar(canvas.width, canvas.height));
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const tick = () => {
      const W = canvas.width, H = canvas.height, cx = W/2, cy = H/2;
      const s = smoothRef.current, m = mouseRef.current;
      s.x += (m.x - s.x) * 0.04;
      s.y += (m.y - s.y) * 0.04;

      /* Tilt + orbs — direct DOM, zero re-renders */
      if (!isMobile && !reducedMotion.current) {
        const tX = s.y * -5, tY = s.x * 5;
        if (contentRef.current)
          contentRef.current.style.transform = `rotateX(${tX}deg) rotateY(${tY}deg)`;
        if (orb1Ref.current)
          orb1Ref.current.style.transform = `translate(${s.x*-28}px,${s.y*-28}px)`;
        if (orb2Ref.current)
          orb2Ref.current.style.transform = `translate(${s.x*28}px,${s.y*28}px)`;
        if (orb3Ref.current)
          orb3Ref.current.style.transform = `translate(${s.x*-18}px,${s.y*-18}px)`;
      }

      ctx.fillStyle = 'rgba(0,0,0,0.26)';
      ctx.fillRect(0, 0, W, H);

      const speed = BASE_SPEED + (Math.abs(s.x) + Math.abs(s.y)) * 3;
      for (const star of starsRef.current) {
        star.pz = star.z;
        star.z -= speed;
        if (star.z <= 0) { Object.assign(star, mkStar(W,H)); star.z=W; star.pz=W; continue; }
        const sx=(star.x/star.z)*W+cx+s.x*45, sy=(star.y/star.z)*H+cy+s.y*45;
        const px=(star.x/star.pz)*W+cx+s.x*45, py=(star.y/star.pz)*H+cy+s.y*45;
        const life=1-star.z/W, op=Math.min(1,life*1.4+0.05), sz=Math.max(0.4,life*3);
        let r=200,g=180,b=255;
        if(life>0.5){const t=(life-0.5)*2;r=Math.round(200+t*55);g=Math.round(180-t*150);b=Math.round(255-t*133);}
        ctx.strokeStyle=`rgba(${r},${g},${b},${op})`; ctx.lineWidth=sz; ctx.lineCap='round';
        ctx.beginPath(); ctx.moveTo(px,py); ctx.lineTo(sx,sy); ctx.stroke();
      }
      frameRef.current = requestAnimationFrame(tick);
    };
    frameRef.current = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(frameRef.current); window.removeEventListener('resize', resize); };
  }, [isMobile]);

  /* ── Typewriter ── */
  useEffect(() => {
    if (typeIdx >= SUBTITLE.length) return;
    const t = setTimeout(() => setTypeIdx(i => i+1), typeIdx === 0 ? 250 : 30 + Math.random()*18);
    return () => clearTimeout(t);
  }, [typeIdx]);

  const scrollToContact = () => document.getElementById('contact')?.scrollIntoView({ behavior:'smooth' });

  /* Words */
  const words: { text: string; gradient: boolean; br?: boolean; delay: number }[] = [
    { text: 'Strategie',   gradient: false, delay: 400  },
    { text: 'di',          gradient: false, delay: 500  },
    { text: 'lead',        gradient: false, delay: 580  },
    { text: 'generation',  gradient: false, delay: 670,  br: true },
    { text: 'per',         gradient: false, delay: 760  },
    { text: 'aziende',     gradient: false, delay: 840  },
    { text: 'che',         gradient: false, delay: 910  },
    { text: 'hanno',       gradient: false, delay: 970  },
    { text: 'il',          gradient: false, delay: 1030 },
    { text: 'coraggio',    gradient: true,  delay: 1100, br: true },
    { text: 'di',          gradient: false, delay: 1260 },
    { text: 'crescere.',   gradient: false, delay: 1340 },
  ];

  /* Orb blur: minimal, very subtle */
  const orbBlur = isMobile ? '120px' : '260px';
  const orbOpacity = isMobile ? 0.10 : 0.14;

  return (
    <section
      id="home"
      aria-label="Hero CORAJE"
      className="min-h-[88dvh] md:min-h-[100dvh] pt-16 md:pt-20 pb-10 md:pb-0 flex items-center justify-center bg-black relative overflow-hidden"
      style={{ contain: 'layout paint' }}
    >
      {/* Starfield */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full z-0"
        aria-hidden="true"
      />

      {/* Nebula orbs — very subtle for minimal look */}
      <div className="absolute inset-0 z-[1] pointer-events-none" aria-hidden="true">
        <div
          ref={orb1Ref}
          className="absolute top-[-30%] right-[-20%] w-[70%] h-[70%] rounded-full bg-gradient-to-br from-[#FF007A] to-[#9D00FF]"
          style={{
            filter: `blur(${orbBlur})`,
            opacity: orbOpacity,
            animation: reducedMotion.current ? 'none' : 'hero-orb-1 12s ease-in-out infinite',
            willChange: 'transform',
          }}
        />
        <div
          ref={orb2Ref}
          className="absolute bottom-[-30%] left-[-20%] w-[70%] h-[70%] rounded-full bg-gradient-to-tr from-[#9D00FF] to-[#FF5E00]"
          style={{
            filter: `blur(${orbBlur})`,
            opacity: orbOpacity,
            animation: reducedMotion.current ? 'none' : 'hero-orb-2 15s ease-in-out infinite',
            willChange: 'transform',
          }}
        />
      </div>

      {/* Vignette — stronger for minimal feel */}
      <div
        className="absolute inset-0 z-[4] pointer-events-none"
        aria-hidden="true"
        style={{ background:'radial-gradient(ellipse at 50% 50%,transparent 20%,rgba(0,0,0,0.92) 100%)' }}
      />

      {/* ════ CONTENT ════ */}
      <div
        ref={contentRef}
        className="container mx-auto px-6 z-10 flex flex-col items-center text-center text-white relative gap-6 md:gap-8"
      >
        {/* Logo — main hero visual */}
        <div style={{ animation: 'fadeIn 0.9s ease 0.1s both' }}>
          <picture>
            <source srcSet="/coraje-logo-black.webp" type="image/webp" />
            <img
              src="/coraje-logo-black.png"
              alt="CORAJE — Strategia · Creatività · Risultati"
              style={{
                width: 'clamp(260px, 52vw, 520px)',
                height: 'auto',
                display: 'block',
              }}
              fetchPriority="high"
              decoding="async"
            />
          </picture>
        </div>

        {/* Typewriter tagline */}
        <div style={{ animation: 'fadeIn 0.8s ease 0.5s both', opacity: 0 }}>
          <span
            className="inline-flex flex-wrap items-center gap-2 text-[0.62rem] md:text-xs font-semibold tracking-[0.18em] md:tracking-[0.26em] uppercase justify-center"
            style={{ color:'rgba(255,255,255,0.50)' }}
          >
            <svg
              viewBox="0 0 24 24" fill="none" stroke="#FF007A"
              strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
              className="w-3 h-3 shrink-0"
              aria-hidden="true"
            >
              <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
              <polyline points="16 7 22 7 22 13" />
            </svg>
            {SUBTITLE.slice(0, typeIdx)}
            {typeIdx < SUBTITLE.length && <span className="hero-cursor" aria-hidden="true">|</span>}
          </span>
        </div>

        {/* CTA */}
        <div
          ref={btnWrapRef}
          style={{
            transition:'transform 0.35s cubic-bezier(0.22,1,0.36,1)',
            animation: 'fadeIn 0.8s ease 0.9s both',
            opacity: 0,
          }}
        >
          <Button
            ref={btnRef}
            size="lg"
            onClick={scrollToContact}
            className="hero-glow-btn rounded-full px-10 md:px-14 py-5 md:py-6 text-sm md:text-base font-bold border relative overflow-hidden tracking-wider uppercase"
            style={{
              color: btnHover ? '#fff' : '#FF007A',
              borderColor: 'rgba(255,0,122,0.50)',
              background: btnHover ? '#FF007A' : 'transparent',
              letterSpacing: '0.10em',
              boxShadow: btnHover
                ? '0 0 60px rgba(255,0,122,0.60),0 0 120px rgba(255,0,122,0.25)'
                : '0 0 24px rgba(255,0,122,0.20)',
              transition:'background 0.3s ease,color 0.3s ease,box-shadow 0.35s ease',
            }}
            onMouseEnter={() => setBtnHover(true)}
            onMouseLeave={() => setBtnHover(false)}
            data-testid="hero-cta"
          >
            Parliamo di Strategia
          </Button>
        </div>
      </div>

      {/* Scroll-down indicator — mobile only */}
      {isMobile && (
        <button
          onClick={() => document.getElementById('chi-e-coraje')?.scrollIntoView({ behavior: 'smooth' })}
          aria-label="Scorri verso il basso"
          className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1"
          style={{ animation: 'fadeIn 0.8s ease 2s both', opacity: 0 }}
        >
          <span className="text-[9px] font-semibold tracking-[0.20em] uppercase" style={{ color: 'rgba(255,255,255,0.35)' }}>Scopri</span>
          <svg
            viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5"
            strokeLinecap="round" strokeLinejoin="round"
            className="w-4 h-4"
            style={{ animation: 'float 2s ease-in-out infinite' }}
          >
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </button>
      )}
    </section>
  );
}
