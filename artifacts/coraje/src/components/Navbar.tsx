import { useState, useEffect, useRef } from 'react';
import { X, Menu, ChevronDown, Building2, Store, ArrowRight, BookOpen, Star, HelpCircle, Zap, Mail } from "lucide-react";
import { CorajeLogo } from './CorajeLogo';
import { scrollToSection } from '@/lib/utils';
import type { ServiceMode } from '../App';

const SERVICE_OPTIONS: Record<ServiceMode, { label: string; color: string; bg: string; icon: typeof Building2 }> = {
  b2b: { label: 'B2B - Aziende',         color: '#00C2CB', bg: 'rgba(0,194,203,0.12)', icon: Building2 },
  b2c: { label: 'B2C - Attività locali', color: '#F59E0B', bg: 'rgba(245,158,11,0.12)', icon: Store },
};

const MOBILE_NAV = [
  { id: 'story',      label: 'Perché CoraJE?',  icon: Zap,       color: '#FF007A', bg: 'rgba(255,0,122,0.08)' },
  { id: 'case-study', label: 'Case Study',       icon: BookOpen,  color: '#FF5E00', bg: 'rgba(255,94,0,0.08)' },
  { id: 'cases',      label: 'Referenze',        icon: Star,      color: '#0A66C2', bg: 'rgba(10,102,194,0.08)' },
  { id: 'faq',        label: 'FAQ',              icon: HelpCircle,color: '#9D00FF', bg: 'rgba(157,0,255,0.08)' },
  { id: 'contact',    label: 'Contatti',         icon: Mail,      color: '#FF007A', bg: 'rgba(255,0,122,0.08)' },
];

interface NavbarProps {
  serviceMode: ServiceMode;
  onServiceModeChange: (mode: ServiceMode) => void;
}

export function Navbar({ serviceMode, onServiceModeChange }: NavbarProps) {
  const [isScrolled, setIsScrolled]       = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen]       = useState(false);
  const [servicesOpen, setServicesOpen]   = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const servicesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (mobileOpen) {
      document.body.classList.add('mobile-menu-open');
    } else {
      document.body.classList.remove('mobile-menu-open');
    }
    return () => document.body.classList.remove('mobile-menu-open');
  }, [mobileOpen]);

  /* Auto-close mobile menu on scroll */
  useEffect(() => {
    if (!mobileOpen) return;
    const handleScroll = () => { if (window.scrollY > 60) setMobileOpen(false); };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mobileOpen]);

  useEffect(() => {
    let rafId = 0;
    const handleScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        setIsScrolled(window.scrollY > 50);
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        setScrollProgress(totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0);
        const sections = ['home', 'story', 'services', 'case-study', 'cases', 'faq', 'contact'];
        for (const section of sections) {
          const el = document.getElementById(section);
          if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= 100 && rect.bottom >= 100) {
              setActiveSection(section);
              break;
            }
          }
        }
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => { window.removeEventListener('scroll', handleScroll); cancelAnimationFrame(rafId); };
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const closeMobile = () => setMobileOpen(false);
  const closeAll = () => { setMobileOpen(false); setServicesOpen(false); };

  const handleServicesClick = (mode: ServiceMode) => {
    onServiceModeChange(mode);
    setServicesOpen(false);
    setMobileOpen(false);
    setTimeout(() => scrollToSection('services'), 80);
  };

  const cur = SERVICE_OPTIONS[serviceMode];
  const isServicesActive = activeSection === 'services';

  /* Shared link classes */
  const desktopLinkBase = 'text-base px-3 py-2 rounded-lg transition-all duration-200 font-medium no-underline';

  return (
    <>
      {/* Scroll progress bar */}
      <div
        className="fixed top-0 left-0 z-[60] h-0.5 transition-all duration-150"
        style={{ width: `${scrollProgress}%`, background: 'linear-gradient(90deg, #FF007A, #9D00FF)' }}
      />

      <nav className="fixed top-0 w-full z-50 bg-black/90 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-4 h-16 md:h-20 flex items-center justify-between gap-4">

          {/* Logo */}
          <a href="#home" onClick={closeAll} className="flex items-center cursor-pointer shrink-0 no-underline" data-testid="nav-logo">
            <span className="md:hidden"><CorajeLogo height={52} /></span>
            <span className="hidden md:block"><CorajeLogo height={72} /></span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1 font-medium">
            <a
              href="#story"
              onClick={closeAll}
              className={`${desktopLinkBase} ${activeSection === 'story' ? 'font-semibold' : ''}`}
              style={{ color: activeSection === 'story' ? '#FF007A' : 'rgba(255,255,255,0.72)' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#FF007A'; (e.currentTarget as HTMLElement).style.background = 'rgba(255,0,122,0.12)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = activeSection === 'story' ? '#FF007A' : 'rgba(255,255,255,0.72)'; (e.currentTarget as HTMLElement).style.background = ''; }}
              data-testid="nav-link-story"
            >
              Perché CoraJE?
            </a>

            <div ref={servicesRef} className="relative">
              <button
                onClick={() => setServicesOpen(v => !v)}
                className="inline-flex items-center gap-1.5 text-base px-3 py-2 rounded-lg font-semibold transition-all duration-300"
                style={{ color: cur.color, background: isServicesActive ? cur.bg : servicesOpen ? cur.bg : 'transparent' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = cur.bg; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = isServicesActive || servicesOpen ? cur.bg : 'transparent'; }}
                data-testid="nav-link-services"
                aria-haspopup="true"
                aria-expanded={servicesOpen}
              >
                Servizi
                <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200" style={{ transform: servicesOpen ? 'rotate(180deg)' : 'rotate(0deg)' }} />
              </button>

              {servicesOpen && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-60 rounded-2xl border border-border bg-background shadow-2xl overflow-hidden z-50">
                  <div className="px-4 pt-3 pb-2">
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">Scegli il tipo di servizio</p>
                  </div>
                  {(Object.entries(SERVICE_OPTIONS) as [ServiceMode, typeof cur][]).map(([key, opt]) => {
                    const Ic = opt.icon;
                    const isActive = key === serviceMode;
                    return (
                      <button
                        key={key}
                        onClick={() => handleServicesClick(key)}
                        className="w-full flex items-center gap-3 px-4 py-3.5 text-sm font-medium transition-colors text-left"
                        style={{ background: isActive ? opt.bg : 'transparent' }}
                        onMouseEnter={e => { if (!isActive) (e.currentTarget as HTMLElement).style.background = opt.bg; }}
                        onMouseLeave={e => { if (!isActive) (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
                      >
                        <span className="w-7 h-7 rounded-full flex items-center justify-center shrink-0" style={{ background: opt.bg }}>
                          <Ic className="w-3.5 h-3.5" style={{ color: opt.color }} />
                        </span>
                        <span style={{ color: opt.color }}>{opt.label}</span>
                        {isActive && <span className="ml-auto w-1.5 h-1.5 rounded-full shrink-0" style={{ background: opt.color }} />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <a
              href="#case-study"
              onClick={closeAll}
              className={`${desktopLinkBase} ${activeSection === 'case-study' ? 'font-semibold' : ''}`}
              style={{ color: activeSection === 'case-study' ? '#FF5E00' : 'rgba(255,255,255,0.72)' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#FF5E00'; (e.currentTarget as HTMLElement).style.background = 'rgba(255,94,0,0.12)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = activeSection === 'case-study' ? '#FF5E00' : 'rgba(255,255,255,0.72)'; (e.currentTarget as HTMLElement).style.background = ''; }}
              data-testid="nav-link-case-study"
            >
              Case Study
            </a>

            <a
              href="#cases"
              onClick={closeAll}
              className={`${desktopLinkBase} ${activeSection === 'cases' ? 'font-semibold' : ''}`}
              style={{ color: activeSection === 'cases' ? '#0A66C2' : 'rgba(255,255,255,0.72)' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#0A66C2'; (e.currentTarget as HTMLElement).style.background = 'rgba(10,102,194,0.12)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = activeSection === 'cases' ? '#0A66C2' : 'rgba(255,255,255,0.72)'; (e.currentTarget as HTMLElement).style.background = ''; }}
              data-testid="nav-link-cases"
            >
              Referenze
            </a>

            <a
              href="#faq"
              onClick={closeAll}
              className={`${desktopLinkBase} ${activeSection === 'faq' ? 'font-semibold' : ''}`}
              style={{ color: activeSection === 'faq' ? '#9D00FF' : 'rgba(255,255,255,0.72)' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#9D00FF'; (e.currentTarget as HTMLElement).style.background = 'rgba(157,0,255,0.12)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = activeSection === 'faq' ? '#9D00FF' : 'rgba(255,255,255,0.72)'; (e.currentTarget as HTMLElement).style.background = ''; }}
              data-testid="nav-link-faq"
            >
              FAQ
            </a>
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center shrink-0">
            <a
              href="#contact"
              onClick={closeAll}
              className="rounded-full px-6 border-2 font-semibold transition-all duration-300 hover:scale-105 inline-flex items-center h-10 no-underline"
              style={{ color: '#FF007A', borderColor: '#FF007A', background: 'rgba(255,0,122,0.12)' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#FF007A'; (e.currentTarget as HTMLElement).style.color = '#fff'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,0,122,0.12)'; (e.currentTarget as HTMLElement).style.color = '#FF007A'; }}
              data-testid="nav-cta"
            >
              Parliamo di Strategia
            </a>
          </div>

          {/* Hamburger */}
          <button
            className="md:hidden inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-bold text-white transition-all duration-200 active:scale-95 shrink-0"
            style={{ background: mobileOpen ? '#9D00FF' : 'linear-gradient(135deg, #FF007A 0%, #9D00FF 100%)', boxShadow: '0 2px 12px rgba(255,0,122,0.35)' }}
            onClick={() => setMobileOpen(v => !v)}
            aria-label={mobileOpen ? 'Chiudi menu' : 'Apri menu'}
            data-testid="mobile-menu-toggle"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            <span>{mobileOpen ? 'Chiudi' : 'Menu'}</span>
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex flex-col md:hidden" style={{ background: 'rgba(0,0,0,0.96)', backdropFilter: 'blur(16px)' }}>

          <div className="h-16 shrink-0" />

          <div className="flex-1 overflow-y-auto px-5 pb-6">

            <p className="text-xs font-semibold uppercase tracking-widest mt-5 mb-3" style={{ color: 'rgba(255,255,255,0.65)' }}>Naviga il sito</p>

            <div className="flex flex-col gap-2">
              {MOBILE_NAV.map(({ id, label, icon: Icon, color, bg }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={closeMobile}
                  className="flex items-center gap-4 w-full rounded-2xl px-4 py-4 no-underline transition-all duration-150 active:scale-[0.98]"
                  style={{ background: activeSection === id ? bg : 'rgba(255,255,255,0.05)', border: `1.5px solid ${activeSection === id ? color : 'rgba(255,255,255,0.10)'}` }}
                >
                  <span className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: bg }}>
                    <Icon className="w-5 h-5" style={{ color }} />
                  </span>
                  <span className="font-semibold text-base" style={{ color: activeSection === id ? color : 'rgba(255,255,255,0.85)' }}>{label}</span>
                  <ArrowRight className="w-4 h-4 ml-auto shrink-0" style={{ color: 'rgba(255,255,255,0.35)' }} />
                </a>
              ))}

              {/* Servizi row */}
              <div className="rounded-2xl overflow-hidden" style={{ border: `1.5px solid ${isServicesActive ? cur.color : 'rgba(255,255,255,0.10)'}`, background: isServicesActive ? cur.bg : 'rgba(255,255,255,0.05)' }}>
                <p className="px-4 pt-4 pb-2 font-semibold text-base" style={{ color: isServicesActive ? cur.color : 'rgba(255,255,255,0.85)' }}>Servizi</p>
                <div className="flex gap-2 px-4 pb-4">
                  {(Object.entries(SERVICE_OPTIONS) as [ServiceMode, typeof cur][]).map(([key, opt]) => {
                    const Ic = opt.icon;
                    const isActive = key === serviceMode;
                    return (
                      <button
                        key={key}
                        onClick={() => handleServicesClick(key)}
                        className="flex-1 flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold border-2 transition-all"
                        style={{
                          color: isActive ? '#fff' : opt.color,
                          borderColor: opt.color,
                          background: isActive ? opt.color : 'transparent',
                        }}
                      >
                        <Ic className="w-4 h-4" />
                        <span>{key === 'b2b' ? 'B2B' : 'B2C'}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* CTA */}
            <a
              href="#contact"
              onClick={closeMobile}
              className="mt-5 w-full rounded-2xl py-4 text-base font-bold text-white transition-all duration-200 active:scale-[0.98] no-underline flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #FF007A 0%, #9D00FF 100%)', boxShadow: '0 4px 20px rgba(255,0,122,0.35)' }}
            >
              Parliamo di Strategia →
            </a>
          </div>
        </div>
      )}
    </>
  );
}
