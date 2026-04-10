import { useEffect, useRef, useState } from "react";

export function CursorGlow() {
  const glowRef  = useRef<HTMLDivElement>(null);
  const dotRef   = useRef<HTMLDivElement>(null);
  const posRef   = useRef({ x: -200, y: -200 });
  const smRef    = useRef({ x: -200, y: -200 });
  const frameRef = useRef(0);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    setIsTouch(window.matchMedia('(hover: none)').matches);
  }, []);

  useEffect(() => {
    if (isTouch) return;

    const onMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', onMove);

    const tick = () => {
      const p = posRef.current;
      const s = smRef.current;
      s.x += (p.x - s.x) * 0.06;
      s.y += (p.y - s.y) * 0.06;

      if (glowRef.current) {
        glowRef.current.style.transform = `translate(${s.x - 250}px, ${s.y - 250}px)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${p.x - 4}px, ${p.y - 4}px)`;
      }
      frameRef.current = requestAnimationFrame(tick);
    };
    frameRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(frameRef.current);
    };
  }, [isTouch]);

  if (isTouch) return null;

  return (
    <>
      <div
        ref={glowRef}
        className="fixed top-0 left-0 w-[500px] h-[500px] rounded-full pointer-events-none z-[9998] will-change-transform"
        style={{
          background: 'radial-gradient(circle, rgba(255,0,122,0.07) 0%, rgba(157,0,255,0.04) 50%, transparent 70%)',
          transform: 'translate(-999px,-999px)',
        }}
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[9999] will-change-transform"
        style={{
          background: 'radial-gradient(circle, #FF007A 0%, rgba(255,0,122,0.4) 100%)',
          boxShadow: '0 0 8px 2px rgba(255,0,122,0.5)',
          transform: 'translate(-999px,-999px)',
        }}
      />
    </>
  );
}
