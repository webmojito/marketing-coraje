import { useState, useEffect } from 'react';

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Torna in cima"
      className="fixed bottom-24 right-6 z-50 w-11 h-11 rounded-full border-2 flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110"
      style={{ borderColor: '#FF007A', background: 'rgba(255,0,122,0.12)', color: '#FF007A' }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.background = '#FF007A';
        (e.currentTarget as HTMLElement).style.color = '#fff';
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.background = 'rgba(255,0,122,0.12)';
        (e.currentTarget as HTMLElement).style.color = '#FF007A';
      }}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <path d="M18 15l-6-6-6 6" />
      </svg>
    </button>
  );
}
