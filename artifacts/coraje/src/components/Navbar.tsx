import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { X, Menu } from "lucide-react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      const sections = ['home', 'story', 'services', 'cases', 'contact'];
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
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const navItems = [
    { id: 'story', label: 'Perché CoraJE?' },
    { id: 'services', label: 'Servizi' },
    { id: 'case-study', label: 'Case Study' },
    { id: 'cases', label: 'Referenze' },
  ];

  return (
    <>
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-background/95 backdrop-blur-md shadow-sm' : 'bg-transparent'}`} style={isScrolled ? { borderBottom: '1px solid transparent', backgroundImage: 'linear-gradient(hsl(var(--background)/0.95), hsl(var(--background)/0.95)), linear-gradient(90deg,#FF007A,#FF5E00,#9D00FF)', backgroundOrigin: 'border-box', backgroundClip: 'padding-box, border-box' } : {}}>
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center cursor-pointer" onClick={() => scrollTo('home')} data-testid="nav-logo">
            <img src="/coraje-logo.png" alt="CORAJE Logo" className="h-9 w-auto object-contain" />
          </div>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8 font-medium">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`text-sm transition-colors hover:text-primary ${activeSection === item.id ? 'text-primary font-bold' : 'text-muted-foreground'}`}
                data-testid={`nav-link-${item.id}`}
              >
                {item.label}
              </button>
            ))}
            <Button onClick={() => scrollTo('contact')} className="bg-primary hover:bg-primary/90 text-white rounded-full px-6" data-testid="nav-cta">
              Parliamo di Strategia
            </Button>
          </div>

          {/* Hamburger button (mobile) */}
          <button
            className="md:hidden p-2 rounded-lg text-foreground hover:text-primary transition-colors"
            onClick={() => setMobileOpen(v => !v)}
            aria-label="Menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-background/98 backdrop-blur-md flex flex-col pt-24 px-6 pb-10 md:hidden">
          <nav className="flex flex-col gap-2 flex-1">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`text-left text-xl font-semibold py-4 border-b border-border transition-colors hover:text-primary ${activeSection === item.id ? 'text-primary' : 'text-foreground'}`}
              >
                {item.label}
              </button>
            ))}
          </nav>
          <Button
            onClick={() => scrollTo('contact')}
            className="w-full bg-primary hover:bg-primary/90 text-white rounded-full py-6 text-lg font-bold mt-6"
          >
            Parliamo di Strategia
          </Button>
        </div>
      )}
    </>
  );
}
