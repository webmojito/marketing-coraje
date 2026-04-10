import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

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
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-background/90 backdrop-blur-md border-b border-border shadow-sm' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <div className="flex items-center cursor-pointer" onClick={() => scrollTo('home')} data-testid="nav-logo">
          <img src="/coraje-logo.png" alt="CORAJE Logo" className="h-10" />
        </div>
        
        <div className="hidden md:flex items-center gap-8 font-medium">
          {[
            { id: 'story', label: 'Perché CoraJE?' },
            { id: 'services', label: 'Servizi' },
            { id: 'cases', label: 'Casi Studio' }
          ].map(item => (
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
      </div>
    </nav>
  );
}
