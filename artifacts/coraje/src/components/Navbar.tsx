import { useState, useEffect } from 'react';
import { X, Menu, ArrowRight, BookOpen, Star, HelpCircle, Zap, Mail, Building2, Home, ClipboardCheck } from "lucide-react";
import { CorajeLogo } from './CorajeLogo';
import { scrollToSection } from '@/lib/utils';

const MOBILE_NAV = [
  { id: 'home',       label: 'Home',            icon: Home,       color: '#FF007A', bg: 'rgba(255,0,122,0.08)' },
  { id: 'story',      label: 'Perché CoraJE?', icon: Zap,        color: '#FF007A', bg: 'rgba(255,0,122,0.08)' },
  { id: 'services',   label: 'Servizi',         icon: Building2,  color: '#00C2CB', bg: 'rgba(0,194,203,0.08)' },
  { id: 'case-study',  label: 'Case Study',      icon: BookOpen,       color: '#FF5E00', bg: 'rgba(255,94,0,0.08)' },
  { id: 'cases',       label: 'Referenze',       icon: Star,           color: '#0A66C2', bg: 'rgba(10,102,194,0.08)' },
  { id: 'assessment',  label: 'Assessment',      icon: ClipboardCheck, color: '#FF007A', bg: 'rgba(255,0,122,0.08)' },
  { id: 'faq',         label: 'FAQ',             icon: HelpCircle,     color: '#9D00FF', bg: 'rgba(157,0,255,0.08)' },
  { id: 'contact',     label: 'Contatti',        icon: Mail,           color: '#FF007A', bg: 'rgba(255,0,122,0.08)' },
];

const NAV_COLORS: Record<string, string> = {
  home:        '#FF007A',
  story:       '#FF007A',
  services:    '#00C2CB',
  'case-study':'#FF5E00',
  cases:       '#0A66C2',
  assessment:  '#FF007A',
  faq:         '#9D00FF',
  contact:     '#FF007A',
};

const NAV_BG: Record<string, string> = {
  story:       'rgba(255,0,122,0.12)',
  services:    'rgba(0,194,203,0.12)',
  'case-study':'rgba(255,94,0,0.12)',
  cases:       'rgba(10,102,194,0.12)',
  assessment:  'rgba(255,0,122,0.12)',
  faq:         'rgba(157,0,255,0.12)',
  contact:     'rgba(255,0,122,0.12)',
};

export function Navbar() {
  const [activeSection, setActiveSection]   = useState('home');
  const [mobileOpen, setMobileOpen]         = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    if (mobileOpen) {
      document.body.classList.add('mobile-menu-open');
    } else {
      document.body.classList.remove('mobile-menu-open');
    }
    return () => document.body.classList.remove('mobile-menu-open');
  }, [mobileOpen]);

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
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        setScrollProgress(totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0);
        const sections = ['home', 'story', 'services', 'case-study', 'cases', 'assessment', 'faq', 'contact'];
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

  const goTo = (id: string) => {
    setMobileOpen(false);
    scrollToSection(id);
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    goTo(id);
  };

  const desktopLink = (id: string, label: string) => {
    const isActive = activeSection === id;
    const color = NAV_COLORS[id] ?? 'rgba(255,255,255,0.72)';
    const bg = NAV_BG[id] ?? 'transparent';
    return (
      <a
        key={id}
        href={`#${id}`}
        onClick={e => handleNavClick(e, id)}
        className={`text-base px-3 py-2 rounded-lg transition-all duration-200 font-medium no-underline ${isActive ? 'font-semibold' : ''}`}
        style={{ color: isActive ? color : 'rgba(255,255,255,0.72)' }}
        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = color; (e.currentTarget as HTMLElement).style.background = bg; }}
        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = isActive ? color : 'rgba(255,255,255,0.72)'; (e.currentTarget as HTMLElement).style.background = ''; }}
        data-testid={`nav-link-${id}`}
      >
        {label}
      </a>
    );
  };

  return (
    <>
      {/* Scroll progress bar */}
      <div
        className="fixed top-0 left-0 z-[60] h-0.5 transition-all duration-150"
        style={{ width: `${scrollProgress}%`, background: 'linear-gradient(90deg, #FF007A, #9D00FF)' }}
      />

      <nav className="fixed top-0 w-full z-50 bg-black/90 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-4 h-32 md:h-44 flex items-center justify-between gap-4">

          {/* Logo */}
          <a
            href="#home"
            onClick={e => handleNavClick(e, 'home')}
            className="flex items-center cursor-pointer shrink-0 no-underline"
            data-testid="nav-logo"
          >
            <span className="md:hidden"><CorajeLogo height={115} /></span>
            <span className="hidden md:block"><CorajeLogo height={162} /></span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1 font-medium">
            {desktopLink('home',        'Home')}
            {desktopLink('story',       'Perché CoraJE?')}
            {desktopLink('services',    'Servizi')}
            {desktopLink('case-study',  'Case Study')}
            {desktopLink('cases',       'Referenze')}
            {desktopLink('assessment',  'Assessment')}
            {desktopLink('faq',         'FAQ')}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center shrink-0">
            <a
              href="#contact"
              onClick={e => handleNavClick(e, 'contact')}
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
        <div
          className="fixed inset-0 z-40 flex flex-col md:hidden"
          style={{ background: 'rgba(0,0,0,0.96)', backdropFilter: 'blur(16px)' }}
        >
          <div className="h-32 shrink-0" />

          <div className="flex-1 overflow-y-auto px-5 pb-6">
            <p className="text-xs font-semibold uppercase tracking-widest mt-5 mb-3" style={{ color: 'rgba(255,255,255,0.65)' }}>
              Naviga il sito
            </p>

            <div className="flex flex-col gap-2">
              {MOBILE_NAV.map(({ id, label, icon: Icon, color, bg }) => (
                <button
                  key={id}
                  onClick={() => goTo(id)}
                  className="flex items-center gap-4 w-full rounded-2xl px-4 py-4 text-left transition-all duration-150 active:scale-[0.98]"
                  style={{
                    background: activeSection === id ? bg : 'rgba(255,255,255,0.05)',
                    border: `1.5px solid ${activeSection === id ? color : 'rgba(255,255,255,0.10)'}`,
                  }}
                >
                  <span className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: bg }}>
                    <Icon className="w-5 h-5" style={{ color }} />
                  </span>
                  <span className="font-semibold text-base" style={{ color: activeSection === id ? color : 'rgba(255,255,255,0.85)' }}>
                    {label}
                  </span>
                  <ArrowRight className="w-4 h-4 ml-auto shrink-0" style={{ color: 'rgba(255,255,255,0.35)' }} />
                </button>
              ))}
            </div>

            {/* CTA */}
            <button
              onClick={() => goTo('contact')}
              className="mt-5 w-full rounded-2xl py-4 text-base font-bold text-white transition-all duration-200 active:scale-[0.98]"
              style={{ background: 'linear-gradient(135deg, #FF007A 0%, #9D00FF 100%)', boxShadow: '0 4px 20px rgba(255,0,122,0.35)' }}
            >
              Parliamo di Strategia →
            </button>
          </div>
        </div>
      )}
    </>
  );
}
