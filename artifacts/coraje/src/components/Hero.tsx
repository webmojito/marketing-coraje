import { Fragment, useState, useEffect, useRef } from "react";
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

  /* Orb blur: lighter on mobile */
  const orbBlur = isMobile ? '100px' : '220px';
  const orbOpacity = isMobile ? 0.20 : 0.30;

  return (
    <section
      id="home"
      aria-label="Hero CORAJE"
      className="min-h-[88dvh] md:min-h-[100dvh] pt-16 md:pt-20 pb-10 md:pb-0 flex items-center justify-center bg-black relative overflow-hidden"
      style={{ perspective: '1200px', contain: 'layout paint' }}
    >
      {/* Starfield */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full z-0"
        aria-hidden="true"
      />

      {/* Nebula orbs */}
      <div className="absolute inset-0 z-[1] pointer-events-none" aria-hidden="true">
        <div
          ref={orb1Ref}
          className="absolute top-[-22%] right-[-12%] w-[65%] h-[65%] rounded-full bg-gradient-to-br from-[#FF007A] to-[#9D00FF] rounded-full"
          style={{
            filter: `blur(${orbBlur})`,
            opacity: orbOpacity,
            animation: reducedMotion.current ? 'none' : 'hero-orb-1 10s ease-in-out infinite',
            willChange: 'transform',
          }}
        />
        <div
          ref={orb2Ref}
          className="absolute bottom-[-22%] left-[-12%] w-[65%] h-[65%] rounded-full bg-gradient-to-tr from-[#9D00FF] to-[#FF5E00]"
          style={{
            filter: `blur(${orbBlur})`,
            opacity: orbOpacity,
            animation: reducedMotion.current ? 'none' : 'hero-orb-2 13s ease-in-out infinite',
            willChange: 'transform',
          }}
        />
        {!isMobile && (
          <div
            ref={orb3Ref}
            className="absolute top-[28%] left-[12%] w-[32%] h-[32%] rounded-full bg-gradient-to-br from-[#FF5E00] to-[#FF007A]"
            style={{
              filter: 'blur(180px)',
              opacity: 0.14,
              animation: reducedMotion.current ? 'none' : 'hero-orb-3 8s ease-in-out infinite',
              willChange: 'transform',
            }}
          />
        )}
      </div>

      {/* Perspective grid floor — desktop only */}
      {!isMobile && (
        <div
          className="absolute z-[2] pointer-events-none"
          aria-hidden="true"
          style={{
            bottom:'-3%', left:'-20%', right:'-20%', height:'50%',
            backgroundImage:
              'repeating-linear-gradient(transparent,transparent calc(55px - 1px),rgba(255,0,122,0.10) calc(55px - 1px),rgba(255,0,122,0.10) 55px),' +
              'repeating-linear-gradient(90deg,transparent,transparent calc(55px - 1px),rgba(157,0,255,0.07) calc(55px - 1px),rgba(157,0,255,0.07) 55px)',
            transform:'perspective(480px) rotateX(74deg)',
            maskImage:'linear-gradient(to top,rgba(0,0,0,0.65) 0%,transparent 75%)',
            WebkitMaskImage:'linear-gradient(to top,rgba(0,0,0,0.65) 0%,transparent 75%)',
          }}
        />
      )}

      {/* Vignette */}
      <div
        className="absolute inset-0 z-[4] pointer-events-none"
        aria-hidden="true"
        style={{ background:'radial-gradient(ellipse at 50% 42%,transparent 32%,rgba(0,0,0,0.88) 100%)' }}
      />

      {/* ════ CONTENT ════ */}
      <div
        ref={contentRef}
        className="container mx-auto px-6 z-10 flex flex-col items-stretch text-center text-white relative"
        style={{ transformStyle: isMobile ? 'flat' : 'preserve-3d' }}
      >
        {/* Badge typewriter */}
        <div style={{ transform:'translateZ(10px)', marginBottom:'clamp(1rem, 3vw, 2.5rem)' }}>
          <span
            className="inline-flex flex-wrap items-center gap-2 px-4 md:px-5 py-2 rounded-full text-[0.60rem] md:text-xs font-semibold tracking-[0.12em] md:tracking-[0.22em] uppercase max-w-[90vw] justify-center"
            style={{ color:'rgba(255,255,255,0.80)' }}
          >
            <svg
              viewBox="0 0 24 24" fill="none" stroke="#9D00FF"
              strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
              className="w-3.5 h-3.5 shrink-0 hero-arrow"
              aria-hidden="true"
            >
              <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
              <polyline points="16 7 22 7 22 13" />
            </svg>
            {SUBTITLE.slice(0, typeIdx)}
            {typeIdx < SUBTITLE.length && <span className="hero-cursor" aria-hidden="true">|</span>}
          </span>
        </div>

        {/* Headline */}
        <h1
          aria-label="Strategie di lead generation per aziende che hanno il coraggio di crescere."
          className="font-bold tracking-tight w-full self-stretch flex flex-wrap justify-center items-baseline"
          style={{ fontSize:'clamp(1.6rem,7vw,4rem)', lineHeight:1.18, marginBottom:'0.5rem', gap:'0.12em 0.3em' }}
        >
          {words.map((w, i) => (
            <Fragment key={i}>
              <ScrambleWord text={w.text} startDelay={w.delay} gradient={w.gradient} />
              {w.br && <span className="hidden md:block" style={{ flexBasis:'100%', height:0 }} aria-hidden="true" />}
            </Fragment>
          ))}
        </h1>

        {/* CTA */}
        <div
          ref={btnWrapRef}
          style={{
            transform: 'translateZ(80px)',
            transition:'transform 0.35s cubic-bezier(0.22,1,0.36,1)',
            marginTop:'clamp(1.25rem, 4vw, 2.5rem)',
          }}
        >
          <Button
            ref={btnRef}
            size="lg"
            onClick={scrollToContact}
            className="hero-glow-btn hero-btn-sweep rounded-full px-9 md:px-12 py-5 md:py-6 text-base md:text-lg font-bold border-2 relative overflow-hidden"
            style={{
              color: btnHover ? '#fff' : '#FF007A',
              borderColor:'#FF007A',
              background: btnHover ? '#FF007A' : 'rgba(255,0,122,0.10)',
              boxShadow: btnHover
                ? '0 0 60px rgba(255,0,122,0.75),0 0 130px rgba(255,0,122,0.35),0 0 220px rgba(157,0,255,0.2)'
                : '0 0 34px rgba(255,0,122,0.32)',
              transition:'background 0.3s ease,color 0.3s ease,box-shadow 0.35s ease',
            }}
            onMouseEnter={() => setBtnHover(true)}
            onMouseLeave={() => setBtnHover(false)}
            data-testid="hero-cta"
          >
            <span className="relative z-10">Parliamo di Strategia</span>
          </Button>
        </div>
      </div>

      {/* Scroll-down indicator — mobile only */}
      {isMobile && (
        <button
          onClick={() => document.getElementById('chi-e-coraje')?.scrollIntoView({ behavior: 'smooth' })}
          aria-label="Scorri verso il basso"
          className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 opacity-60"
          style={{ animation: 'fadeIn 0.8s ease 2s both' }}
        >
          <span className="text-[10px] font-semibold tracking-widest uppercase text-white/70">Scopri</span>
          <svg
            viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"
            strokeLinecap="round" strokeLinejoin="round"
            className="w-5 h-5"
            style={{ animation: 'float 2s ease-in-out infinite' }}
          >
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </button>
      )}
    </section>
  );
}
