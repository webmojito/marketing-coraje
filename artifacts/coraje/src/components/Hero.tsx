import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";

const NUM_STARS = 220;
const BASE_SPEED = 4;

type Star = { x: number; y: number; z: number; pz: number };

function mkStar(W: number, H: number): Star {
  return {
    x: (Math.random() - 0.5) * W * 2.5,
    y: (Math.random() - 0.5) * H * 2.5,
    z: Math.random() * W,
    pz: 0,
  };
}

export function Hero() {
  const canvasRef  = useRef<HTMLCanvasElement>(null);
  const starsRef   = useRef<Star[]>([]);
  const frameRef   = useRef(0);
  const mouseRef   = useRef({ x: 0, y: 0 });
  const smoothRef  = useRef({ x: 0, y: 0 });
  const [smooth, setSmooth] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);

  const scrollToContact = () =>
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  /* ── Mouse / gyro tracking (desktop only) ── */
  useEffect(() => {
    if (isMobile) return;
    const onMove = (e: MouseEvent) => {
      mouseRef.current = {
        x: (e.clientX / window.innerWidth  - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      };
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, [isMobile]);

  /* ── Canvas animation loop ── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      starsRef.current = Array.from({ length: NUM_STARS }, () => mkStar(canvas.width, canvas.height));
    };
    resize();
    window.addEventListener('resize', resize);

    const tick = () => {
      const W = canvas.width, H = canvas.height;
      const cx = W / 2, cy = H / 2;

      const s = smoothRef.current, m = mouseRef.current;
      s.x += (m.x - s.x) * 0.04;
      s.y += (m.y - s.y) * 0.04;
      setSmooth({ x: s.x, y: s.y });

      const speed = BASE_SPEED + Math.abs(s.x) * 2.5 + Math.abs(s.y) * 2.5;

      ctx.fillStyle = 'rgba(30, 38, 55, 0.28)';
      ctx.fillRect(0, 0, W, H);

      const stars = starsRef.current;
      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];
        star.pz = star.z;
        star.z -= speed;
        if (star.z <= 0) {
          stars[i] = mkStar(W, H);
          stars[i].z  = W;
          stars[i].pz = W;
          continue;
        }

        const sx = (star.x / star.z)  * W + cx + s.x * 40;
        const sy = (star.y / star.z)  * H + cy + s.y * 40;
        const px = (star.x / star.pz) * W + cx + s.x * 40;
        const py = (star.y / star.pz) * H + cy + s.y * 40;

        const life    = 1 - star.z / W;
        const size    = Math.max(0.4, life * 2.8);
        const opacity = Math.min(1, life * 1.4 + 0.05);

        let r = 200, g = 180, b = 255;
        if (life > 0.5) {
          const t = (life - 0.5) * 2;
          r = Math.round(200 + t * 55);
          g = Math.round(180 - t * 150);
          b = Math.round(255 - t * 133);
        }

        ctx.strokeStyle = `rgba(${r},${g},${b},${opacity})`;
        ctx.lineWidth   = size;
        ctx.lineCap     = 'round';
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(sx, sy);
        ctx.stroke();
      }

      frameRef.current = requestAnimationFrame(tick);
    };

    frameRef.current = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frameRef.current);
      window.removeEventListener('resize', resize);
    };
  }, []);

  /* No 3D tilt on mobile — skip for performance & usability */
  const tiltX = isMobile ? 0 : smooth.y * -6;
  const tiltY = isMobile ? 0 : smooth.x *  6;

  return (
    <section
      id="home"
      className="min-h-[100dvh] pt-20 flex items-center bg-[#1a2035] relative overflow-hidden"
      style={{ perspective: '1200px' }}
    >
      {/* Star canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full z-0" />

      {/* Nebula blobs */}
      <div className="absolute inset-0 z-[1] pointer-events-none">
        <div
          className="absolute top-[-15%] right-[-8%] w-[52%] h-[52%] rounded-full bg-gradient-to-br from-[#FF007A] to-[#9D00FF] blur-[160px] opacity-25"
          style={{ transform: isMobile ? '' : `translate(${smooth.x * -25}px, ${smooth.y * -25}px)` }}
        />
        <div
          className="absolute bottom-[-15%] left-[-8%] w-[52%] h-[52%] rounded-full bg-gradient-to-tr from-[#9D00FF] to-[#FF5E00] blur-[160px] opacity-25"
          style={{ transform: isMobile ? '' : `translate(${smooth.x * 25}px, ${smooth.y * 25}px)` }}
        />
      </div>

      {/* Vignette */}
      <div
        className="absolute inset-0 z-[2] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, transparent 40%, rgba(15,20,35,0.75) 100%)' }}
      />

      {/* Content */}
      <div
        className="container mx-auto px-6 z-10 flex flex-col items-center text-center text-white relative w-full"
        style={{
          transform: `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Availability badge */}
        <div
          className="hero-fade-up mb-6"
          style={{ animationDelay: '0s', transform: 'translateZ(20px)' }}
        >
          <div className="inline-flex items-center gap-2.5 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm text-white/70 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="badge-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Disponibile per nuovi progetti
          </div>
        </div>

        <div className="hero-fade-up mb-3" style={{ animationDelay: '0.15s', transform: 'translateZ(8px)' }}>
          <span className="text-white/40 text-xs md:text-sm font-light tracking-[0.2em] md:tracking-[0.28em] uppercase">
            Digital Marketing & Lead Generation B2B
          </span>
        </div>

        <h1
          className="hero-fade-up text-[2.1rem] sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-4 max-w-4xl leading-[1.1]"
          style={{ animationDelay: '0.3s', transform: 'translateZ(36px)' }}
        >
          Strategie digitali{" "}
          <br className="hidden md:block" />
          <span className="gradient-text-shimmer">
            per aziende che hanno il coraggio
          </span>{" "}
          di crescere.
        </h1>

        <div
          className="hero-fade-up mt-6 md:mt-9 flex flex-col sm:flex-row items-center gap-4"
          style={{ animationDelay: '0.5s', transform: 'translateZ(72px)' }}
        >
          <Button
            size="lg"
            onClick={scrollToContact}
            className="hero-glow-btn bg-primary hover:bg-primary/90 text-white rounded-full px-8 md:px-10 py-5 md:py-6 text-base md:text-lg font-bold transition-colors"
            data-testid="hero-cta"
          >
            Parliamo di Strategia
          </Button>
          <button
            onClick={() => document.getElementById('story')?.scrollIntoView({ behavior: 'smooth' })}
            className="flex items-center gap-2 text-white/50 hover:text-white/80 text-sm transition-colors group"
          >
            Scopri di più
            <svg className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
