import { useState, useEffect, lazy, Suspense } from "react";
import { Navbar } from './components/Navbar';
import { CorajeLogo } from './components/CorajeLogo';
import { Hero } from './components/Hero';
import { CursorGlow } from './components/CursorGlow';
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

const Story       = lazy(() => import('./components/Story').then(m => ({ default: m.Story })));
const Services    = lazy(() => import('./components/Services').then(m => ({ default: m.Services })));
const CaseStudies = lazy(() => import('./components/CaseStudies').then(m => ({ default: m.CaseStudies })));
const References  = lazy(() => import('./components/References').then(m => ({ default: m.References })));
const FAQ         = lazy(() => import('./components/FAQ').then(m => ({ default: m.FAQ })));
const Contact     = lazy(() => import('./components/Contact').then(m => ({ default: m.Contact })));

export type ServiceMode = 'b2b' | 'b2c';

function SectionFallback() {
  return <div style={{ minHeight: '200px' }} aria-hidden="true" />;
}

function App() {
  const [serviceMode, setServiceMode] = useState<ServiceMode>('b2b');

  /* ── Scroll-reveal IntersectionObserver ── */
  useEffect(() => {
    const SELECTORS = [
      'section h2',
      'section h3',
      'section > div > p.uppercase, section p[class*="tracking-widest"]',
      '[data-testid$="-title"]',
      '[data-testid^="service-card"]',
      '[data-testid^="reference-card"]',
      '[data-testid^="case-card"]',
      '.rounded-3xl.bg-card',
      '.rounded-2xl.border.border-border',
      'section .grid > div',
    ];

    const elements: Element[] = [];
    SELECTORS.forEach(sel => {
      document.querySelectorAll(sel).forEach((el, i) => {
        if (!el.closest('#home') && !el.classList.contains('sr')) {
          el.classList.add('sr');
          const delays = ['sr-delay-1','sr-delay-2','sr-delay-3','sr-delay-4','sr-delay-5'];
          el.classList.add(delays[i % delays.length]);
          elements.push(el);
        }
      });
    });

    const io = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('sr-visible');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    elements.forEach(el => io.observe(el));

    /* ── Card tilt-on-hover (mouse tracking per card) ── */
    const cards = document.querySelectorAll('[data-testid^="service-card"], [data-testid^="case-card"]');
    cards.forEach(card => {
      const el = card as HTMLElement;
      const onEnter = (e: MouseEvent) => {
        const rect = el.getBoundingClientRect();
        const cx = (e.clientX - rect.left) / rect.width  - 0.5;
        const cy = (e.clientY - rect.top)  / rect.height - 0.5;
        el.style.transform = `translateY(-6px) rotateX(${-cy * 8}deg) rotateY(${cx * 8}deg) scale(1.015)`;
        el.style.transition = 'transform 0.15s ease';
        el.style.boxShadow  = '0 24px 60px rgba(255,0,122,0.14)';
      };
      const onLeave = () => {
        el.style.transform  = '';
        el.style.transition = 'transform 0.4s cubic-bezier(0.22,1,0.36,1)';
        el.style.boxShadow  = '';
      };
      el.addEventListener('mousemove', onEnter as EventListener);
      el.addEventListener('mouseleave', onLeave);
    });

    return () => io.disconnect();
  }, []);

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-background font-sans text-foreground selection:bg-primary/20 selection:text-primary">
        <CursorGlow />

        {/* Floating WhatsApp button */}
        <a
          href="https://wa.me/393457020270"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Scrivimi su WhatsApp"
          className="fixed bottom-6 right-6 z-50 group"
          style={{ filter: 'drop-shadow(0 4px 16px rgba(37,211,102,0.45))' }}
        >
          <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30 scale-110" />
          <span className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] transition-transform duration-200 group-hover:scale-110">
            <svg viewBox="0 0 24 24" fill="white" className="w-7 h-7">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
            </svg>
          </span>
        </a>

        <Navbar serviceMode={serviceMode} onServiceModeChange={setServiceMode} />
        <main>
          <Hero />

          {/* ── GEO: Sezione "Chi è CORAJE" – semanticamente ricca per AI crawler ── */}
          <section
            id="chi-e-coraje"
            aria-label="Chi è CORAJE"
            className="relative border-b overflow-hidden"
            style={{ borderColor: 'rgba(255,0,122,0.12)', background: 'rgba(255,0,122,0.04)' }}
          >
            <div className="container mx-auto px-4 py-10 md:py-14 max-w-5xl">
              <div className="grid md:grid-cols-2 gap-8 md:gap-14 items-center">
                <div>
                  <p
                    className="text-xs font-bold uppercase tracking-widest mb-4"
                    style={{ color: '#E8A0FF' }}
                  >
                    Chi è CORAJE
                  </p>
                  <h2 className="text-xl md:text-2xl font-bold text-white leading-snug mb-3">
                    Una realtà specializzata in lead generation e digital marketing per aziende B2B e attività locali B2C.
                  </h2>
                  <p className="text-gray-300 text-base md:text-lg leading-relaxed">
                    Aiuto team marketing e commerciali a costruire sistemi di acquisizione più efficaci
                    attraverso <strong className="text-white">strategia</strong>,{' '}
                    <strong className="text-white">advertising</strong> e{' '}
                    <strong className="text-white">marketing automation</strong>.
                  </p>
                </div>
                <div className="hidden md:block">
                  <img
                    src="/abstract-growth.png"
                    alt="Visualizzazione astratta di crescita e lead generation B2B"
                    width={800}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    className="rounded-2xl w-full object-cover"
                    style={{ opacity: 0.88 }}
                  />
                </div>
              </div>
            </div>
          </section>

          <div style={{ contentVisibility: 'auto', containIntrinsicSize: '0 600px' }}>
            <Suspense fallback={<SectionFallback />}>
              <Story />
            </Suspense>
          </div>
          <div style={{ contentVisibility: 'auto', containIntrinsicSize: '0 800px' }}>
            <Suspense fallback={<SectionFallback />}>
              <Services serviceMode={serviceMode} onServiceModeChange={setServiceMode} />
            </Suspense>
          </div>
          <div style={{ contentVisibility: 'auto', containIntrinsicSize: '0 800px' }}>
            <Suspense fallback={<SectionFallback />}>
              <CaseStudies />
            </Suspense>
          </div>
          <div style={{ contentVisibility: 'auto', containIntrinsicSize: '0 600px' }}>
            <Suspense fallback={<SectionFallback />}>
              <References />
            </Suspense>
          </div>
          <div style={{ contentVisibility: 'auto', containIntrinsicSize: '0 600px' }}>
            <Suspense fallback={<SectionFallback />}>
              <FAQ />
            </Suspense>
          </div>
          <div style={{ contentVisibility: 'auto', containIntrinsicSize: '0 500px' }}>
            <Suspense fallback={<SectionFallback />}>
              <Contact />
            </Suspense>
          </div>
        </main>

        <footer className="bg-black text-white/50 py-12 border-t border-white/10">
          <div className="container mx-auto px-4 flex flex-col items-center gap-8">
            {/* Keyword-rich internal navigation links */}
            <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium">
              {[
                { label: 'Lead Generation B2B', href: '#services' },
                { label: 'Digital Marketing B2C', href: '#services' },
                { label: 'Chi è CORAJE', href: '#chi-e-coraje' },
                { label: 'Case Study', href: '#case-study' },
                { label: 'Referenze', href: '#cases' },
                { label: 'FAQ', href: '#faq' },
                { label: 'Contatti', href: '#contact' },
              ].map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  className="text-white/65 hover:text-[#FF007A] transition-colors duration-200"
                >
                  {label}
                </a>
              ))}
            </nav>

            <div className="w-full flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <CorajeLogo height={200} />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href="https://www.linkedin.com/in/jessica-roccia-digital-marketing-manager?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
                target="_blank"
                rel="me noopener noreferrer"
                aria-label="LinkedIn"
                className="w-11 h-11 rounded-full flex items-center justify-center transition-colors group"
                style={{ background: 'rgba(255,255,255,0.07)' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#0A66C2'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.07)'; }}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-[#0A66C2] group-hover:text-white">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>

              <a
                href="#contact"
                aria-label="Email"
                className="w-11 h-11 rounded-full flex items-center justify-center transition-colors group"
                style={{ background: 'rgba(255,255,255,0.07)' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#9D00FF'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.07)'; }}
                onClick={e => { e.preventDefault(); const u='jessica.roccia'; const d='coraje.it'; window.location.href=`mailto:${u}@${d}`; }}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-[#9D00FF] group-hover:text-white">
                  <rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                </svg>
              </a>

              <a
                href="https://wa.me/393457020270"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-11 h-11 rounded-full flex items-center justify-center transition-colors group"
                style={{ background: 'rgba(255,255,255,0.07)' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#25D366'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.07)'; }}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-[#25D366] group-hover:text-white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
                </svg>
              </a>

              <a
                href="tel:+393457020270"
                className="flex items-center gap-2 border font-semibold px-5 py-2.5 rounded-full transition-all duration-300 text-sm hover:scale-105"
                style={{ color: '#FF007A', borderColor: 'rgba(255,0,122,0.45)', background: 'transparent' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#FF007A'; (e.currentTarget as HTMLElement).style.color = '#fff'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; (e.currentTarget as HTMLElement).style.color = '#FF007A'; }}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.5 2 2 0 0 1 3.6 1.3h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.9a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                Chiamami
              </a>
            </div>

              <p className="text-sm text-center md:text-right" style={{ color: 'rgba(255,255,255,0.55)' }}>
                &copy; {new Date().getFullYear()} CORAJE. Tutti i diritti riservati.
              </p>
            </div>
          </div>
        </footer>
      </div>
      <Toaster />
    </TooltipProvider>
  );
}

export default App;
