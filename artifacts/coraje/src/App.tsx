import { useState, useEffect, lazy, Suspense } from "react";
import { scrollToSection } from '@/lib/utils';
import { Navbar } from './components/Navbar';
import { CorajeLogo } from './components/CorajeLogo';
import { Hero } from './components/Hero';
import { CursorGlow } from './components/CursorGlow';
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

const Collaborations = lazy(() => import('./components/Collaborations').then(m => ({ default: m.Collaborations })));
const StoryMethod = lazy(() => import('./components/StoryMethod').then(m => ({ default: m.StoryMethod })));
const Story      = lazy(() => import('./components/Story').then(m => ({ default: m.Story })));
const Services   = lazy(() => import('./components/Services').then(m => ({ default: m.Services })));
const CaseStudies= lazy(() => import('./components/CaseStudies').then(m => ({ default: m.CaseStudies })));
const References = lazy(() => import('./components/References').then(m => ({ default: m.References })));
const FAQ        = lazy(() => import('./components/FAQ').then(m => ({ default: m.FAQ })));
const Contact    = lazy(() => import('./components/Contact').then(m => ({ default: m.Contact })));

export type ServiceMode = 'b2b' | 'b2c';

function App() {
  const [serviceMode, setServiceMode] = useState<ServiceMode>('b2b');
  const [hoveredEdu, setHoveredEdu] = useState<number | null>(null);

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

        <Navbar />
        <main>
          <Hero />

          {/* ── GEO: Sezione "Chi è CORAJE" – semanticamente ricca per AI crawler ── */}
          <section
            id="chi-e-coraje"
            aria-label="Chi è CORAJE"
            className="relative border-b overflow-hidden"
            style={{ borderColor: 'rgba(255,0,122,0.12)', background: 'rgba(255,0,122,0.04)' }}
          >
            <div className="absolute right-0 top-0 bottom-0 w-2/5 hidden md:block pointer-events-none select-none" style={{ maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.55) 45%)', WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.55) 45%)' }}>
              <picture>
                <source srcSet="/abstract-growth.webp" type="image/webp" />
                <img src="/abstract-growth.png" alt="" width={800} height={600} loading="lazy" decoding="async" className="w-full h-full object-cover" style={{ opacity: 0.75 }} />
              </picture>
            </div>
            <div className="container mx-auto px-4 py-12 md:py-16 max-w-3xl relative">
              <p className="text-xs font-bold uppercase tracking-widest mb-8" style={{ color: '#E8A0FF' }}>
                Scopri chi sono
              </p>

              {/* Profile header */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-10">
                <div
                  className="w-32 h-32 rounded-full overflow-hidden shrink-0"
                  style={{ boxShadow: '0 0 0 3px rgba(255,0,122,0.50)' }}
                >
                  <img
                    src="/jessica.jpg"
                    alt="Jessica Roccia"
                    width="128"
                    height="128"
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <h2 className="text-2xl md:text-3xl font-black text-white mb-1">Jessica Roccia</h2>
                  <p
                    className="text-sm md:text-base font-semibold mb-3"
                    style={{ background: 'linear-gradient(90deg,#FF007A,#FF5E00,#9D00FF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}
                  >
                    Digital Marketing Strategist &amp; Lead Generation Expert
                  </p>
                  <div className="space-y-2 text-gray-300 text-sm md:text-base leading-relaxed">
                    <p>
                      Laureata in Marketing e Ricerche di mercato presso la{' '}
                      <a href="https://www.unipi.it/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-[#FF007A] transition-colors">Università di Pisa</a>
                      , con Master in Digital Marketing presso{' '}
                      <a href="https://www.pin.unifi.it/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-[#FF007A] transition-colors">PIN di Prato</a>
                      {' '}–{' '}
                      <a href="https://www.unifi.it/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-[#FF007A] transition-colors">Università di Firenze</a>
                      {' '}e specializzazione in Blockchain presso il{' '}
                      <a href="https://www.polimi.it/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-[#FF007A] transition-colors">Politecnico di Milano</a>.
                    </p>
                    <p>
                      Nella vita ho sempre avuto un problema: <strong className="text-white">la curiosità</strong>. Quella che ti porta a dire <em>"vediamo come funziona"</em> e poi si ritrova a ottimizzare campagne, funnel, CRM, Ads e anche un po' la vita degli altri.
                    </p>
                    <p>
                      E sì, ho scelto il marketing perché è uno dei pochi linguaggi che unisce tutto questo: analisi e creatività, numeri e intuizione, strategia e relazione.
                    </p>
                  </div>
                </div>
              </div>

              {/* Education pills */}
              {(() => {
                const EDU = [
                  { degree: 'Laurea triennale in Economia Aziendale', uni: 'Università di Pisa', url: 'https://www.unipi.it/', color: '#FF007A' },
                  { degree: 'Programma Erasmus+ in Spagna', uni: 'Universidad de Cadiz', url: 'https://www.uca.es/', color: '#FF5E00' },
                  { degree: 'Master in Digital Marketing', uni: 'Polo PIN di Prato, Università di Firenze', url: 'https://www.polopin.it/', color: '#9D00FF' },
                  { degree: 'Laurea Magistrale in Marketing e Ricerche di Mercato', uni: 'Università di Pisa', url: 'https://www.unipi.it/', color: '#00C9FF' },
                  { degree: 'Blockchain Program', uni: 'Politecnico di Milano', url: 'https://www.polimi.it/', color: '#FFD700' },
                  { degree: 'Master in Green Economy e Digitalizzazione dei sistemi produttivi', uni: 'Università San Raffaele di Roma', url: 'https://www.unisr.it/', color: '#00D48A' },
                ];
                return (
                  <div className="flex flex-wrap gap-3 mb-8">
                    {EDU.map((item, i) => {
                      const hovered = hoveredEdu === i;
                      return (
                        <a
                          key={i}
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onMouseEnter={() => setHoveredEdu(i)}
                          onMouseLeave={() => setHoveredEdu(null)}
                          className="flex flex-col px-4 py-2.5 rounded-xl border transition-all duration-200 no-underline cursor-pointer"
                          style={hovered
                            ? { background: `${item.color}18`, borderColor: item.color, boxShadow: `0 0 12px ${item.color}33` }
                            : { background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.12)' }
                          }
                        >
                          <span
                            className="text-xs font-medium leading-snug mb-0.5 transition-colors duration-200"
                            style={{ color: hovered ? '#fff' : 'rgba(255,255,255,0.60)' }}
                          >
                            {item.degree}
                          </span>
                          <span
                            className="text-sm font-bold leading-snug transition-colors duration-200 flex items-center gap-1"
                            style={{ color: hovered ? item.color : 'rgba(255,255,255,0.85)' }}
                          >
                            {item.uni}
                            <svg className="inline-block w-3 h-3 shrink-0" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8">
                              <path d="M2 10L10 2M10 2H5M10 2v5"/>
                            </svg>
                          </span>
                        </a>
                      );
                    })}
                  </div>
                );
              })()}

              {/* LinkedIn CTA — before Cosa faccio */}
              <div className="mb-10">
                <a
                  href="https://www.linkedin.com/in/jessica-roccia-digital-marketing-manager?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-full px-6 py-3 font-semibold text-sm transition-all duration-300 hover:scale-105 no-underline"
                  style={{ background: 'rgba(10,102,194,0.15)', border: '1.5px solid rgba(10,102,194,0.50)', color: '#5BA4F5' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#0A66C2'; (e.currentTarget as HTMLElement).style.color = '#fff'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(10,102,194,0.15)'; (e.currentTarget as HTMLElement).style.color = '#5BA4F5'; }}
                >
                  <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="currentColor" aria-hidden="true">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                  Connettiti con me su LinkedIn
                </a>
              </div>

              {/* Divider */}
              <div className="border-t mb-10" style={{ borderColor: 'rgba(255,0,122,0.18)' }} />

              {/* Cosa faccio */}
              <h2 className="text-xl md:text-2xl font-bold text-white mb-4">Cosa faccio</h2>
              <div className="space-y-5 text-gray-300 text-base md:text-lg leading-relaxed mb-8">
                <p>
                  Sono una consulente marketing specializzata nello sviluppo di{' '}
                  <strong className="text-white">strategie di crescita</strong> per aziende IT,
                  Software House, Cybersecurity, startup e realtà B2B.
                </p>
                <p>
                  Negli anni ho costruito il mio percorso lavorando a stretto contatto con{' '}
                  <strong className="text-white">realtà multinazionali, piccole e medie imprese</strong>{' '}
                  e agenzie di marketing, sviluppando un approccio concreto, orientato alla crescita e al business.
                </p>
              </div>

              <ul className="space-y-3 mb-10">
                {[
                  'Aumentare visibilità e fatturato',
                  'Rafforzare il proprio posizionamento',
                  'Generare opportunità di business più qualificate',
                  'Integrare la sostenibilità nel modello aziendale trasformandola in un vantaggio competitivo reale',
                ].map(item => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      className="mt-1 w-4 h-4 rounded-full shrink-0 flex items-center justify-center"
                      style={{ background: 'rgba(255,0,122,0.15)', border: '1.5px solid rgba(255,0,122,0.50)' }}
                    >
                      <svg viewBox="0 0 10 10" className="w-2.5 h-2.5" fill="none">
                        <path d="M2 5.5l2 2 4-4" stroke="#FF007A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </span>
                    <span className="text-gray-200 text-base leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>

              {/* Certifications */}
              {(() => {
                const CERTS = [
                  { label: 'Google Ads' },
                  { label: 'HubSpot Marketing Software' },
                  { label: 'Semrush' },
                  { label: 'Conductor All-Star' },
                  { label: 'Cybersecurity MY DPO' },
                  { label: 'Corso Sophos' },
                ];
                const COLORS = ['#FF007A','#FF5E00','#9D00FF','#00C9FF','#FFD700','#00D48A'];
                return (
                  <div className="mt-10 pt-8 border-t" style={{ borderColor: 'rgba(255,0,122,0.18)' }}>
                    <p className="text-xs font-bold uppercase tracking-widest mb-5" style={{ color: '#E8A0FF' }}>
                      Certificazioni
                    </p>
                    <div className="flex flex-wrap gap-2.5">
                      {CERTS.map(({ label }, i) => (
                        <span
                          key={label}
                          className="text-xs font-semibold px-3 py-1.5 rounded-full border"
                          style={{
                            color: COLORS[i],
                            borderColor: `${COLORS[i]}44`,
                            background: `${COLORS[i]}12`,
                          }}
                        >
                          {label}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })()}

              {/* Case study CTA */}
              <button
                onClick={() => scrollToSection('case-study')}
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold text-sm transition-all duration-300 hover:scale-105 mt-8"
                style={{ background: 'rgba(255,94,0,0.12)', border: '1.5px solid rgba(255,94,0,0.45)', color: '#FF5E00' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#FF5E00'; (e.currentTarget as HTMLElement).style.color = '#fff'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,94,0,0.12)'; (e.currentTarget as HTMLElement).style.color = '#FF5E00'; }}
              >
                Dai un'occhiata ai miei case study
                <svg viewBox="0 0 16 16" className="w-4 h-4" fill="none" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </section>

          <Suspense fallback={null}>
            <div className="mt-10 md:mt-16">
              <StoryMethod />
            </div>
            <Services serviceMode={serviceMode} onServiceModeChange={setServiceMode} />
            <CaseStudies />
            <References />
            <Collaborations />
            <Story />
            <FAQ />
            <Contact />
          </Suspense>
        </main>

        <footer className="bg-black text-white/50 py-12 border-t border-white/10">
          <div className="container mx-auto px-4 flex flex-col items-center gap-8">
            {/* Keyword-rich internal navigation links */}
            <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium">
              {[
                { label: 'Lead Generation B2B',   id: 'services', mode: 'b2b' as ServiceMode | null },
                { label: 'Digital Marketing B2C',  id: 'services', mode: 'b2c' as ServiceMode | null },
                { label: 'Chi è CORAJE',           id: 'chi-e-coraje', mode: null },
                { label: 'Case Study',             id: 'case-study',   mode: null },
                { label: 'Referenze',              id: 'cases',        mode: null },
                { label: 'FAQ',                    id: 'faq',          mode: null },
                { label: 'Contatti',               id: 'contact',      mode: null },
              ].map(({ label, id, mode }) => (
                <button
                  key={label}
                  onClick={() => {
                    if (mode) setServiceMode(mode);
                    scrollToSection(id);
                  }}
                  className="text-white/65 hover:text-[#FF007A] transition-colors duration-200"
                >
                  {label}
                </button>
              ))}
            </nav>

            <div className="w-full flex flex-col md:flex-row justify-between items-center gap-6">
            <button
              onClick={() => scrollToSection('home')}
              className="flex items-center gap-2 cursor-pointer"
              aria-label="Torna in cima"
            >
              <CorajeLogo height={220} />
            </button>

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
