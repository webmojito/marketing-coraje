import { Fragment, useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";

const NUM_STARS = 240;
const BASE_SPEED = 3.5;

type Star = { x: number; y: number; z: number; pz: number };
function mkStar(W: number, H: number): Star {
  return { x: (Math.random()-0.5)*W*2.5, y: (Math.random()-0.5)*H*2.5, z: Math.random()*W, pz: 0 };
}

const SUBTITLE = "DIGITAL MARKETING & LEAD GENERATION";
const SCRAMBLE_CHARS = "abcdefghijklmnopqrstuvwxyz0123456789@#$!?";

function ScrambleWord({ text, startDelay, gradient }: { text: string; startDelay: number; gradient: boolean }) {
  const [display, setDisplay] = useState<string[]>(() => text.split('').map(() => ''));
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => {
      setVisible(true);
      const totalFrames = 16;
      let frame = 0;

      const tick = setInterval(() => {
        frame++;
        const lockedAt = Math.floor((frame / totalFrames) * text.length);
        setDisplay(
          text.split('').map((ch, i) => {
            if (i < lockedAt) return ch;
            return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
          })
        );
        if (frame >= totalFrames) {
          clearInterval(tick);
          setDisplay(text.split(''));
        }
      }, 30);

      return () => clearInterval(tick);
    }, startDelay);

    return () => clearTimeout(t);
  }, [text, startDelay]);

  return (
    <span
      className={`inline-block ${gradient ? 'gradient-text-shimmer' : 'text-white'}`}
      style={{ display: visible ? 'inline-block' : 'none' }}
    >
      {display.join('')}
    </span>
  );
}

export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef  = useRef<Star[]>([]);
  const frameRef  = useRef(0);
  const mouseRef  = useRef({ x: 0, y: 0 });
  const smoothRef = useRef({ x: 0, y: 0 });
  const btnRef    = useRef<HTMLButtonElement>(null);

  const [smooth,   setSmooth]   = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);
  const [typeIdx,  setTypeIdx]  = useState(0);
  const [btnMag,   setBtnMag]   = useState({ x: 0, y: 0 });
  const [btnHover, setBtnHover] = useState(false);

  /* ── Mobile ── */
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  /* ── Mouse + magnetic button ── */
  useEffect(() => {
    if (isMobile) return;
    const onMove = (e: MouseEvent) => {
      mouseRef.current = {
        x: (e.clientX / window.innerWidth  - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      };
      const btn = btnRef.current;
      if (btn) {
        const r = btn.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top  + r.height / 2);
        const dist = Math.sqrt(dx * dx + dy * dy);
        setBtnMag(dist < 160 ? { x: dx*(1-dist/160)*0.42, y: dy*(1-dist/160)*0.42 } : { x:0, y:0 });
      }
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, [isMobile]);

  /* ── Starfield canvas ── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      const numStars = window.innerWidth < 768 ? 100 : NUM_STARS;
      starsRef.current = Array.from({ length: numStars }, () => mkStar(canvas.width, canvas.height));
    };
    resize();
    window.addEventListener('resize', resize);

    const tick = () => {
      const W = canvas.width, H = canvas.height, cx = W/2, cy = H/2;
      const s = smoothRef.current, m = mouseRef.current;
      s.x += (m.x - s.x) * 0.04;
      s.y += (m.y - s.y) * 0.04;
      setSmooth({ x: s.x, y: s.y });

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
  }, []);

  /* ── Typewriter ── */
  useEffect(() => {
    if (typeIdx >= SUBTITLE.length) return;
    const t = setTimeout(() => setTypeIdx(i => i+1), typeIdx === 0 ? 250 : 30 + Math.random()*18);
    return () => clearTimeout(t);
  }, [typeIdx]);

  const tiltX = isMobile ? 0 : smooth.y * -5;
  const tiltY = isMobile ? 0 : smooth.x *  5;
  const scrollToContact = () => document.getElementById('contact')?.scrollIntoView({ behavior:'smooth' });

  /* Words with start delay (ms) for scramble stagger */
  const words: { text: string; gradient: boolean; br?: boolean; delay: number }[] = [
    { text: 'Strategie',  gradient: false, delay: 400  },
    { text: 'digitali',   gradient: false, delay: 520,  br: true },
    { text: 'per',        gradient: true,  delay: 640  },
    { text: 'aziende',    gradient: true,  delay: 740  },
    { text: 'che',        gradient: true,  delay: 830  },
    { text: 'hanno',      gradient: true,  delay: 910  },
    { text: 'il',         gradient: true,  delay: 980  },
    { text: 'coraggio',   gradient: true,  delay: 1060, br: true },
    { text: 'di',         gradient: false, delay: 1230 },
    { text: 'crescere.',  gradient: false, delay: 1310 },
  ];

  return (
    <section
      id="home"
      className="min-h-[100dvh] pt-20 flex items-center justify-center bg-black relative overflow-hidden"
      style={{ perspective: '1200px' }}
    >
      {/* Starfield */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full z-0" />

      {/* Nebula orbs */}
      <div className="absolute inset-0 z-[1] pointer-events-none">
        <div className="absolute top-[-22%] right-[-12%] w-[65%] h-[65%] rounded-full bg-gradient-to-br from-[#FF007A] to-[#9D00FF] blur-[220px] opacity-30"
          style={{ animation:'hero-orb-1 10s ease-in-out infinite', transform: isMobile?'':` translate(${smooth.x*-28}px,${smooth.y*-28}px)` }} />
        <div className="absolute bottom-[-22%] left-[-12%] w-[65%] h-[65%] rounded-full bg-gradient-to-tr from-[#9D00FF] to-[#FF5E00] blur-[220px] opacity-30"
          style={{ animation:'hero-orb-2 13s ease-in-out infinite', transform: isMobile?'':` translate(${smooth.x*28}px,${smooth.y*28}px)` }} />
        <div className="absolute top-[28%] left-[12%] w-[32%] h-[32%] rounded-full bg-gradient-to-br from-[#FF5E00] to-[#FF007A] blur-[180px] opacity-14"
          style={{ animation:'hero-orb-3 8s ease-in-out infinite', transform: isMobile?'':` translate(${smooth.x*-18}px,${smooth.y*-18}px)` }} />
      </div>

      {/* Perspective grid floor */}
      <div className="absolute z-[2] pointer-events-none" style={{
        bottom:'-3%', left:'-20%', right:'-20%', height:'50%',
        backgroundImage:
          'repeating-linear-gradient(transparent,transparent calc(55px - 1px),rgba(255,0,122,0.10) calc(55px - 1px),rgba(255,0,122,0.10) 55px),' +
          'repeating-linear-gradient(90deg,transparent,transparent calc(55px - 1px),rgba(157,0,255,0.07) calc(55px - 1px),rgba(157,0,255,0.07) 55px)',
        transform:'perspective(480px) rotateX(74deg)',
        maskImage:'linear-gradient(to top,rgba(0,0,0,0.65) 0%,transparent 75%)',
        WebkitMaskImage:'linear-gradient(to top,rgba(0,0,0,0.65) 0%,transparent 75%)',
      }} />

      {/* Vignette */}
      <div className="absolute inset-0 z-[4] pointer-events-none"
        style={{ background:'radial-gradient(ellipse at 50% 42%,transparent 32%,rgba(0,0,0,0.88) 100%)' }} />

      {/* ════ CONTENT ════ */}
      <div
        className="container mx-auto px-6 z-10 flex flex-col items-stretch text-center text-white relative"
        style={{ transform:`rotateX(${tiltX}deg) rotateY(${tiltY}deg)`, transformStyle:'preserve-3d' }}
      >
        {/* Badge typewriter */}
        <div style={{ transform:'translateZ(10px)', marginBottom:'clamp(1rem, 3vw, 2.5rem)' }}>
          <span className="hero-badge inline-flex flex-wrap items-center gap-2 px-4 md:px-5 py-2 rounded-full text-[0.60rem] md:text-xs font-semibold tracking-[0.12em] md:tracking-[0.22em] uppercase max-w-[90vw] justify-center"
            style={{ border:'1px solid rgba(157,0,255,0.4)', background:'rgba(157,0,255,0.07)', backdropFilter:'blur(8px)', color:'rgba(255,255,255,0.80)' }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="#9D00FF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5 shrink-0">
              <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
              <polyline points="16 7 22 7 22 13" />
            </svg>
            {SUBTITLE.slice(0, typeIdx)}
            {typeIdx < SUBTITLE.length && <span className="hero-cursor">|</span>}
          </span>
        </div>

        {/* Headline - scramble decode effect */}
        <h1
          className="font-bold tracking-tight w-full self-stretch flex flex-wrap justify-center items-baseline"
          style={{ fontSize:'clamp(2rem,6vw,5.5rem)', lineHeight:1.18, marginBottom:'0.5rem', gap:'0.12em 0.3em' }}
        >
          {words.map((w, i) => (
            <Fragment key={i}>
              <ScrambleWord text={w.text} startDelay={w.delay} gradient={w.gradient} />
              {w.br && <span className="hidden md:block" style={{ flexBasis:'100%', height:0 }} />}
            </Fragment>
          ))}
        </h1>

        {/* CTA */}
        <div style={{ transform:`translateZ(80px) translate(${btnMag.x}px,${btnMag.y}px)`, transition:'transform 0.35s cubic-bezier(0.22,1,0.36,1)', marginTop:'2.5rem' }}>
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

        {/* Stats row */}
        <div style={{ transform:'translateZ(20px)', marginTop:'3.5rem' }}
          className="flex flex-wrap justify-center gap-8 md:gap-14">
          {[
            { value: '50+', label: 'aziende seguite' },
            { value: '3×', label: 'ROI medio' },
            { value: '10+', label: 'anni di esperienza' },
          ].map(({ value, label }) => (
            <div key={label} className="flex flex-col items-center gap-1">
              <span className="text-2xl md:text-3xl font-black" style={{ background:'linear-gradient(90deg,#FF007A,#FF5E00,#9D00FF)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>{value}</span>
              <span className="text-xs md:text-sm text-white/50 font-medium uppercase tracking-widest">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 animate-bounce" style={{ opacity: 0.45 }}>
        <span className="text-white text-[10px] uppercase tracking-[0.2em] font-medium">Scopri</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>
    </section>
  );
}
