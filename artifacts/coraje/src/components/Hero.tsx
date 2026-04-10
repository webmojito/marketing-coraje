import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";

const PARTICLES = [
  { x: '15%', y: '22%', size: 4, color: '#FF007A', opacity: 0.7, depth: 0.9, dur: 6.2, delay: 0, dir: 'a' },
  { x: '75%', y: '14%', size: 6, color: '#9D00FF', opacity: 0.5, depth: 1.3, dur: 8.1, delay: 1.1, dir: 'b' },
  { x: '62%', y: '72%', size: 3, color: '#FF5E00', opacity: 0.7, depth: 0.6, dur: 7.0, delay: 2.2, dir: 'a' },
  { x: '30%', y: '82%', size: 5, color: '#FF007A', opacity: 0.45, depth: 1.6, dur: 5.5, delay: 0.7, dir: 'b' },
  { x: '86%', y: '48%', size: 4, color: '#9D00FF', opacity: 0.6, depth: 0.8, dur: 9.3, delay: 3.1, dir: 'a' },
  { x: '8%',  y: '58%', size: 6, color: '#FF5E00', opacity: 0.5, depth: 1.1, dur: 6.8, delay: 1.6, dir: 'b' },
  { x: '52%', y: '91%', size: 3, color: '#FF007A', opacity: 0.4, depth: 1.0, dur: 8.4, delay: 2.7, dir: 'a' },
  { x: '91%', y: '28%', size: 5, color: '#9D00FF', opacity: 0.55, depth: 1.4, dur: 7.2, delay: 0.9, dir: 'b' },
  { x: '42%', y: '8%',  size: 4, color: '#FF5E00', opacity: 0.65, depth: 0.7, dur: 5.8, delay: 1.9, dir: 'a' },
  { x: '23%', y: '43%', size: 3, color: '#FF007A', opacity: 0.5, depth: 1.2, dur: 9.6, delay: 3.6, dir: 'b' },
  { x: '70%', y: '86%', size: 10, color: '#9D00FF', opacity: 0.18, depth: 0.3, dur: 12, delay: 0, dir: 'a' },
  { x: '18%', y: '32%', size: 8,  color: '#FF007A', opacity: 0.14, depth: 0.2, dur: 10, delay: 2, dir: 'b' },
  { x: '55%', y: '54%', size: 12, color: '#FF5E00', opacity: 0.10, depth: 0.4, dur: 14, delay: 4, dir: 'a' },
  { x: '5%',  y: '90%', size: 5, color: '#9D00FF', opacity: 0.5, depth: 0.85, dur: 7.5, delay: 0.4, dir: 'b' },
  { x: '95%', y: '75%', size: 3, color: '#FF007A', opacity: 0.6, depth: 1.05, dur: 6.6, delay: 2.9, dir: 'a' },
];

export function Hero() {
  const mouseRef = useRef({ x: 0, y: 0 });
  const smoothRef = useRef({ x: 0, y: 0 });
  const frameRef = useRef(0);
  const [smooth, setSmooth] = useState({ x: 0, y: 0 });

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseRef.current = {
        x: (e.clientX / window.innerWidth  - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      };
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  useEffect(() => {
    const tick = () => {
      const s = smoothRef.current;
      const m = mouseRef.current;
      s.x += (m.x - s.x) * 0.04;
      s.y += (m.y - s.y) * 0.04;
      setSmooth({ x: s.x, y: s.y });
      frameRef.current = requestAnimationFrame(tick);
    };
    frameRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameRef.current);
  }, []);

  const tiltX = smooth.y * -7;
  const tiltY = smooth.x *  7;

  return (
    <section
      id="home"
      className="min-h-[100dvh] pt-20 flex items-center bg-[#2d3748] relative overflow-hidden"
      style={{ perspective: '1100px' }}
    >
      {/* ── Grid overlay for depth feel ── */}
      <div
        className="absolute inset-0 z-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          transform: `translate(${smooth.x * -8}px, ${smooth.y * -8}px)`,
        }}
      />

      {/* ── Background blobs — 3 depth layers ── */}
      <div className="absolute inset-0 z-0 opacity-30">
        {/* Far layer — slow */}
        <div
          className="absolute -top-[20%] -right-[10%] w-[55%] h-[55%] rounded-full bg-gradient-to-br from-[#FF007A] to-[#FF5E00] blur-[130px]"
          style={{ transform: `translate(${smooth.x * -18}px, ${smooth.y * -18}px) scale(1)` }}
        />
        <div
          className="absolute -bottom-[20%] -left-[10%] w-[55%] h-[55%] rounded-full bg-gradient-to-tr from-[#9D00FF] to-[#FF007A] blur-[130px]"
          style={{ transform: `translate(${smooth.x * 18}px, ${smooth.y * 18}px)` }}
        />
        {/* Mid layer */}
        <div
          className="absolute top-[25%] left-[15%] w-[35%] h-[35%] rounded-full bg-[#9D00FF] blur-[160px] opacity-60"
          style={{ transform: `translate(${smooth.x * -32}px, ${smooth.y * -32}px)` }}
        />
        {/* Near layer — fast */}
        <div
          className="absolute top-[55%] right-[20%] w-[20%] h-[20%] rounded-full bg-[#FF5E00] blur-[80px] opacity-70"
          style={{ transform: `translate(${smooth.x * 45}px, ${smooth.y * 45}px)` }}
        />
      </div>

      {/* ── Floating particles ── */}
      <div className="absolute inset-0 z-1 pointer-events-none">
        {PARTICLES.map((p, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width:  p.size,
              height: p.size,
              left:   p.x,
              top:    p.y,
              backgroundColor: p.color,
              opacity: p.opacity,
              filter: p.size > 7 ? 'blur(4px)' : 'blur(0.5px)',
              transform: `translate(${smooth.x * p.depth * 28}px, ${smooth.y * p.depth * 28}px)`,
              animation: `hero-particle-${p.dir} ${p.dur}s ease-in-out ${p.delay}s infinite`,
            }}
          />
        ))}
      </div>

      {/* ── Main content — 3D tilting scene ── */}
      <div
        className="container mx-auto px-4 z-10 flex flex-col items-center text-center text-white"
        style={{
          transform: `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Label — closest z-depth */}
        <div
          className="hero-fade-up mb-3"
          style={{ animationDelay: '0.1s', transform: 'translateZ(10px)' }}
        >
          <span className="text-white/60 text-sm md:text-base font-light tracking-[0.2em] uppercase">
            Digital Marketing & Lead Generation
          </span>
        </div>

        {/* Heading — mid depth */}
        <h1
          className="hero-fade-up text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-4 max-w-4xl leading-tight"
          style={{ animationDelay: '0.3s', transform: 'translateZ(30px)' }}
        >
          Strategie digitali{" "}
          <br className="hidden md:block" />
          <span className="gradient-text-shimmer">
            per aziende che hanno il coraggio
          </span>{" "}
          di crescere.
        </h1>

        {/* CTA — nearest z-depth — pops forward */}
        <div
          className="hero-fade-up mt-10"
          style={{ animationDelay: '0.65s', transform: 'translateZ(60px)' }}
        >
          <Button
            size="lg"
            onClick={scrollToContact}
            className="hero-glow-btn bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-6 text-lg font-bold transition-colors"
            data-testid="hero-cta"
          >
            Parliamo di Strategia
          </Button>
        </div>
      </div>
    </section>
  );
}
