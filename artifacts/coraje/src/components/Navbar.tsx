import React, { useState, useEffect, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { X, Menu, ChevronDown, Building2, Store } from "lucide-react";
import type { ServiceMode } from '../App';

const SERVICE_OPTIONS: Record<ServiceMode, { label: string; color: string; bg: string; icon: typeof Building2 }> = {
  b2b: { label: 'B2B - Aziende',         color: '#00C2CB', bg: 'rgba(0,194,203,0.12)', icon: Building2 },
  b2c: { label: 'B2C - Attività locali', color: '#F59E0B', bg: 'rgba(245,158,11,0.12)', icon: Store },
};

interface NavbarProps {
  serviceMode: ServiceMode;
  onServiceModeChange: (mode: ServiceMode) => void;
}

export function Navbar({ serviceMode, onServiceModeChange }: NavbarProps) {
  const [isScrolled, setIsScrolled]     = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen]     = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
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

  useEffect(() => {
    const handleScroll = () => {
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
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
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

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToServices = (mode: ServiceMode) => {
    onServiceModeChange(mode);
    setServicesOpen(false);
    setMobileOpen(false);
    setTimeout(() => {
      document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  const simpleNavItems = [
    { id: 'story',      label: 'Perché CoraJE?' },
    { id: 'case-study', label: 'Case Study' },
    { id: 'cases',      label: 'Referenze' },
  ];

  const cur = SERVICE_OPTIONS[serviceMode];
  const isServicesActive = activeSection === 'services';

  return (
    <>
      {/* Scroll progress bar */}
      <div
        className="fixed top-0 left-0 z-[60] h-0.5 transition-all duration-150"
        style={{ width: `${scrollProgress}%`, background: 'linear-gradient(90deg, #FF007A, #9D00FF)' }}
      />

      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-md' : 'bg-transparent'}`}>
        <div className="container mx-auto px-4 h-16 md:h-20 flex items-center justify-between gap-4">

          {/* Logo */}
          <div className="flex items-center cursor-pointer shrink-0" onClick={() => scrollTo('home')} data-testid="nav-logo">
            <img
              src="/coraje-logo.png"
              alt="CORAJE"
              width="148"
              height="30"
              fetchPriority="high"
              decoding="async"
              className="h-8 md:h-9 w-auto transition-all duration-300"
              style={!isScrolled ? { filter: 'brightness(0) invert(1)' } : undefined}
            />
          </div>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1 font-medium">

            {/* Perché CoraJE? */}
            <button
              onClick={() => scrollTo('story')}
              className={`text-sm px-3 py-2 rounded-lg transition-all duration-200 font-medium ${activeSection === 'story' ? 'font-semibold' : ''}`}
              style={{ color: activeSection === 'story' ? '#FF007A' : isScrolled ? '#2d3748' : 'rgba(255,255,255,0.75)' }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.color = '#FF007A';
                (e.currentTarget as HTMLElement).style.background = 'rgba(255,0,122,0.08)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.color = activeSection === 'story' ? '#FF007A' : isScrolled ? '#2d3748' : 'rgba(255,255,255,0.75)';
                (e.currentTarget as HTMLElement).style.background = '';
              }}
              data-testid="nav-link-story"
            >
              Perché CoraJE?
            </button>

            {/* Servizi dropdown - integrato con B2B/B2C */}
            <div ref={servicesRef} className="relative">
              <button
                onClick={() => setServicesOpen(v => !v)}
                className="inline-flex items-center gap-1.5 text-sm px-3 py-2 rounded-lg font-semibold transition-all duration-300"
                style={{
                  color: cur.color,
                  background: isServicesActive ? cur.bg : servicesOpen ? cur.bg : 'transparent',
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = cur.bg; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = isServicesActive || servicesOpen ? cur.bg : 'transparent'; }}
                data-testid="nav-link-services"
                aria-haspopup="true"
                aria-expanded={servicesOpen}
              >
                Servizi
                <ChevronDown
                  className="w-3.5 h-3.5 transition-transform duration-200"
                  style={{ transform: servicesOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                />
              </button>

              {/* Dropdown panel */}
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
                        onClick={() => scrollToServices(key)}
                        className="w-full flex items-center gap-3 px-4 py-3.5 text-sm font-medium transition-colors text-left"
                        style={{ background: isActive ? opt.bg : 'transparent' }}
                        onMouseEnter={e => { if (!isActive) (e.currentTarget as HTMLElement).style.background = opt.bg; }}
                        onMouseLeave={e => { if (!isActive) (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
                      >
                        <span className="w-7 h-7 rounded-full flex items-center justify-center shrink-0" style={{ background: opt.bg }}>
                          <Ic className="w-3.5 h-3.5" style={{ color: opt.color }} />
                        </span>
                        <span style={{ color: opt.color }}>{opt.label}</span>
                        {isActive && (
                          <span className="ml-auto w-1.5 h-1.5 rounded-full shrink-0" style={{ background: opt.color }} />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Case Study - hover arancione */}
            <button
              onClick={() => scrollTo('case-study')}
              className={`text-sm px-3 py-2 rounded-lg transition-all duration-200 font-medium ${activeSection === 'case-study' ? 'font-semibold' : ''}`}
              style={{ color: activeSection === 'case-study' ? '#FF5E00' : isScrolled ? '#2d3748' : 'rgba(255,255,255,0.75)' }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.color = '#FF5E00';
                (e.currentTarget as HTMLElement).style.background = 'rgba(255,94,0,0.08)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.color = activeSection === 'case-study' ? '#FF5E00' : isScrolled ? '#2d3748' : 'rgba(255,255,255,0.75)';
                (e.currentTarget as HTMLElement).style.background = '';
              }}
              data-testid="nav-link-case-study"
            >
              Case Study
            </button>

            {/* Referenze - hover LinkedIn blu */}
            <button
              onClick={() => scrollTo('cases')}
              className={`text-sm px-3 py-2 rounded-lg transition-all duration-200 font-medium ${activeSection === 'cases' ? 'font-semibold' : ''}`}
              style={{ color: activeSection === 'cases' ? '#0A66C2' : isScrolled ? '#2d3748' : 'rgba(255,255,255,0.75)' }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.color = '#0A66C2';
                (e.currentTarget as HTMLElement).style.background = 'rgba(10,102,194,0.08)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.color = activeSection === 'cases' ? '#0A66C2' : isScrolled ? '#2d3748' : 'rgba(255,255,255,0.75)';
                (e.currentTarget as HTMLElement).style.background = '';
              }}
              data-testid="nav-link-cases"
            >
              Referenze
            </button>

            {/* FAQ */}
            <button
              onClick={() => scrollTo('faq')}
              className={`text-sm px-3 py-2 rounded-lg transition-all duration-200 font-medium ${activeSection === 'faq' ? 'font-semibold' : ''}`}
              style={{ color: activeSection === 'faq' ? '#9D00FF' : isScrolled ? '#2d3748' : 'rgba(255,255,255,0.75)' }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.color = '#9D00FF';
                (e.currentTarget as HTMLElement).style.background = 'rgba(157,0,255,0.08)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.color = activeSection === 'faq' ? '#9D00FF' : isScrolled ? '#2d3748' : 'rgba(255,255,255,0.75)';
                (e.currentTarget as HTMLElement).style.background = '';
              }}
              data-testid="nav-link-faq"
            >
              FAQ
            </button>
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center shrink-0">
            <Button
              onClick={() => scrollTo('contact')}
              className="rounded-full px-6 border-2 font-semibold transition-all duration-300 hover:scale-105"
              style={{ color: '#FF007A', borderColor: '#FF007A', background: 'rgba(255,0,122,0.12)' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#FF007A'; (e.currentTarget as HTMLElement).style.color = '#fff'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,0,122,0.12)'; (e.currentTarget as HTMLElement).style.color = '#FF007A'; }}
              data-testid="nav-cta"
            >
              Parliamo di Strategia
            </Button>
          </div>

          {/* Hamburger (mobile) */}
          <button
            className="md:hidden p-2 rounded-lg transition-colors hover:text-primary"
            style={{ color: isScrolled ? '#2d3748' : '#fff' }}
            onClick={() => setMobileOpen(v => !v)}
            aria-label="Menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-background/98 backdrop-blur-md flex flex-col pt-20 px-6 pb-10 md:hidden overflow-y-auto">
          <nav className="flex flex-col gap-1 flex-1">

            <button
              onClick={() => scrollTo('story')}
              className={`text-left text-xl font-semibold py-4 border-b border-border transition-colors hover:text-primary ${activeSection === 'story' ? 'text-primary' : 'text-foreground'}`}
            >
              Perché CoraJE?
            </button>

            {/* Servizi con subtoggle B2B/B2C */}
            <div className="border-b border-border py-4">
              <p className={`text-xl font-semibold mb-3 ${isServicesActive ? 'text-primary' : 'text-foreground'}`}>
                Servizi
              </p>
              <div className="flex gap-2">
                {(Object.entries(SERVICE_OPTIONS) as [ServiceMode, typeof cur][]).map(([key, opt]) => {
                  const Ic = opt.icon;
                  const isActive = key === serviceMode;
                  return (
                    <button
                      key={key}
                      onClick={() => scrollToServices(key)}
                      className="flex-1 flex items-center justify-center gap-2 rounded-full py-2.5 text-sm font-semibold border-2 transition-all"
                      style={{
                        color: opt.color,
                        borderColor: isActive ? opt.color : 'transparent',
                        background: isActive ? opt.bg : 'rgba(255,255,255,0.04)',
                      }}
                    >
                      <Ic className="w-4 h-4" style={{ color: opt.color }} />
                      <span>{key === 'b2b' ? 'B2B' : 'B2C'}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              onClick={() => scrollTo('case-study')}
              className={`text-left text-xl font-semibold py-4 border-b border-border transition-colors hover:text-primary ${activeSection === 'case-study' ? 'text-primary' : 'text-foreground'}`}
            >
              Case Study
            </button>

            <button
              onClick={() => scrollTo('cases')}
              className={`text-left text-xl font-semibold py-4 border-b border-border transition-colors hover:text-primary ${activeSection === 'cases' ? 'text-primary' : 'text-foreground'}`}
            >
              Referenze
            </button>

            <button
              onClick={() => scrollTo('faq')}
              className={`text-left text-xl font-semibold py-4 border-b border-border transition-colors ${activeSection === 'faq' ? 'text-[#9D00FF]' : 'text-foreground hover:text-[#9D00FF]'}`}
            >
              FAQ
            </button>
          </nav>

          <Button
            onClick={() => scrollTo('contact')}
            className="w-full rounded-full py-6 text-lg font-bold mt-6 border-2 transition-all duration-300"
            style={{ color: '#FF007A', borderColor: '#FF007A', background: 'rgba(255,0,122,0.12)' }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#FF007A'; (e.currentTarget as HTMLElement).style.color = '#fff'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,0,122,0.12)'; (e.currentTarget as HTMLElement).style.color = '#FF007A'; }}
          >
            Parliamo di Strategia
          </Button>
        </div>
      )}
    </>
  );
}
