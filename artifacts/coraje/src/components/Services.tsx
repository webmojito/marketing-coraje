import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { scrollToSection } from '@/lib/utils';
import { CheckCircle2, ArrowRight, ChevronLeft, ChevronRight, Building2, Store, Utensils, Scissors, Stethoscope, Dumbbell, Hammer, Home, BedDouble, LayoutGrid, Code2, ShieldCheck, TrendingUp, FlaskConical, GraduationCap, Rocket, Target, Users2, Zap, BarChart3, Phone, Globe, Eye, Search, Megaphone, Share2, Wand2, CalendarCheck, Award, Lock } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import type { ComponentType, SVGProps, CSSProperties } from "react";

type LucideIcon = ComponentType<SVGProps<SVGSVGElement> & { className?: string }>;

const B2B_ICONS: Record<string, LucideIcon> = {
  "lead-gen":    Target,
  "s-marketing": Users2,
  "automation":  Zap,
  "advertising": BarChart3,
  "outbound":    Phone,
  "web":         Globe,
};

const B2C_ICONS: Record<string, LucideIcon> = {
  "preview":         Eye,
  "visibilita":      Search,
  "sponsorizzazione":Megaphone,
  "social":          Share2,
  "restyling":       Wand2,
  "prenotazioni":    CalendarCheck,
};
import type { ServiceMode } from '../App';

const COLORS: Record<ServiceMode, { hex: string; light: string; border: string; shadow: string; text: string }> = {
  b2b: { hex: '#00C2CB', light: 'rgba(0,194,203,0.10)', border: 'rgba(0,194,203,0.35)', shadow: 'rgba(0,194,203,0.12)', text: '#00C2CB' },
  b2c: { hex: '#F59E0B', light: 'rgba(245,158,11,0.10)', border: 'rgba(245,158,11,0.35)', shadow: 'rgba(245,158,11,0.12)', text: '#F59E0B' },
};

const b2bServices = [
  {
    id: "lead-gen",
    title: "Lead Generation",
    tagline: "Per aziende che non aspettano i clienti: li attraggono.",
    description: "Progettazione di strategie di lead generation pensate per generare opportunità reali, in target e pronte per essere lavorate dal team commerciale.",
    items: [
      "Acquisizione: Definizione del target, creazione e ottimizzazione funnel, strategie inbound/outbound",
      "Qualificazione dei lead (MQL/SQL) e monitoraggio performance",
      "Demand Generation & Nurturing: Lead magnet B2B, strategie eventi & webinar",
      "Social selling (LinkedIn) e lead scoring"
    ]
  },
  {
    id: "s-marketing",
    title: "S-Marketing (Sales + Marketing)",
    tagline: "Marketing e vendite, finalmente dalla stessa parte.",
    description: "Allineamento marketing e sales per eliminare dispersioni, incomprensioni e lead inutili.",
    items: [
      "Allineamento obiettivi marketing & sales",
      "Definizione funnel condiviso e processi di handover",
      "Ottimizzazione dei flussi tra team",
      "KPI comuni e misurazione delle performance"
    ]
  },
  {
    id: "automation",
    title: "Marketing Automation",
    tagline: "Trasforma il tuo CRM in un motore di crescita.",
    description: "Progettazione di sistemi di automazione per tracciare, nutrire e convertire i contatti in modo intelligente.",
    items: [
      "Setup e ottimizzazione CRM",
      "Creazione workflow automatizzati",
      "Lead nurturing e segmentazione avanzata",
      "Analisi dati e ottimizzazione delle conversioni"
    ]
  },
  {
    id: "advertising",
    title: "Performance Marketing",
    tagline: "Investimenti pubblicitari che generano risultati.",
    description: "Campagne advertising orientate alla lead generation e al ROI.",
    items: [
      "Strategia advertising (Meta, Google, LinkedIn)",
      "Creazione e gestione campagne e targeting avanzato",
      "Ottimizzazione continua (CPC, CPL, ROI)",
      "Reporting chiaro e orientato al business"
    ]
  },
  {
    id: "outbound",
    title: "Outbound & Cold Calls",
    tagline: "Per aziende che hanno il coraggio di andare a prendere i clienti.",
    description: "Costruzione di strategie outbound efficaci. Dalla lista in excel alla presa di un appuntamento.",
    items: [
      "Definizione target e liste qualificate",
      "Script e framework di contatto",
      "Strategie multicanale (call, email, LinkedIn)",
      "Supporto alla conversione e follow-up"
    ]
  },
  {
    id: "web",
    title: "Siti Web & Landing Page",
    tagline: "Non solo belli: progettati per convertire.",
    description: "Siti e landing page pensati per trasformare il traffico in contatti.",
    items: [
      "Struttura UX/UI orientata alla conversione",
      "Copywriting strategico",
      "Ottimizzazione performance e CRO",
      "Integrazione con CRM e strumenti marketing"
    ]
  }
];

const b2cServices = [
  {
    id: "preview",
    title: "Sito Web con Preview Gratuita",
    tagline: "Prima lo vedi, poi decidi. Senza rischi.",
    description: "Realizziamo una bozza reale e navigabile del tuo sito in 24 ore. Nessun acconto, nessun impegno. Solo quando sei convinto, andiamo online.",
    items: [
      "Preview gratuita e personalizzata in 24–48h",
      "Link privato per navigare il sito prima del lancio",
      "Progettazione UX/UI su misura per la tua attività",
      "Nessun costo anticipato: paghi solo se ti piace"
    ]
  },
  {
    id: "visibilita",
    title: "Visibilità su Google",
    tagline: "Se non sei su Google, non esisti.",
    description: "Un sito professionale ottimizzato per essere trovato dai clienti locali che cercano esattamente quello che offri.",
    items: [
      "SEO locale per comparire nelle ricerche di zona",
      "Google Business Profile configurato e ottimizzato",
      "Sito veloce e ottimizzato per smartphone",
      "Struttura pensata per convertire i visitatori in clienti"
    ]
  },
  {
    id: "sponsorizzazione",
    title: "Sponsorizzazione Contenuti",
    tagline: "Raggiungi i tuoi clienti dove passano il tempo.",
    description: "Campagne pubblicitarie su Meta (Facebook e Instagram) e Google Ads pensate per portare clienti reali alla tua attività locale.",
    items: [
      "Campagne Meta Ads su Facebook e Instagram geolocalizzate",
      "Google Ads: ricerca locale, display e Performance Max",
      "Creazione grafiche e contenuti per le inserzioni",
      "Monitoraggio budget, risultati e ottimizzazione continua"
    ]
  },
  {
    id: "social",
    title: "Presenza Social Locale",
    tagline: "I social sono importanti, ma non sono tuoi.",
    description: "Ti aiutiamo a usare i social come leva per portare traffico al sito - la tua casa digitale - senza dipendere dagli algoritmi.",
    items: [
      "Strategia Instagram e Facebook per attività locali",
      "Contenuti che mostrano il vero valore del tuo lavoro",
      "Integrazione social nel sito per coerenza del brand",
      "Piano editoriale e gestione della community"
    ]
  },
  {
    id: "restyling",
    title: "Restyling Sito Esistente",
    tagline: "Un sito datato allontana i clienti.",
    description: "Se hai già un sito ma non ti rappresenta o non converte, lo modernizziamo mantenendo la tua identità.",
    items: [
      "Analisi del sito attuale e dei competitor",
      "Redesign moderno e mobile-first",
      "Ottimizzazione velocità e performance",
      "Aggiornamento contenuti e testi strategici"
    ]
  },
  {
    id: "prenotazioni",
    title: "Prenotazioni & Contatti Online",
    tagline: "I tuoi clienti prenotano, tu lavori.",
    description: "Integriamo sistemi di prenotazione, form di contatto e chat WhatsApp direttamente nel sito.",
    items: [
      "Sistema di prenotazione online integrato",
      "Form di contatto e richiesta preventivo",
      "Collegamento diretto WhatsApp Business",
      "Gestione orari, menu e servizi sempre aggiornati"
    ]
  }
];

interface ServicesProps {
  serviceMode: ServiceMode;
  onServiceModeChange: (mode: ServiceMode) => void;
}

export function Services({ serviceMode, onServiceModeChange }: ServicesProps) {
  const c = COLORS[serviceMode];
  const services = serviceMode === 'b2b' ? b2bServices : b2cServices;

  const carouselRef = useRef<HTMLDivElement>(null);
  const [cIdx, setCIdx] = useState(0);

  useEffect(() => {
    setCIdx(0);
    if (carouselRef.current) carouselRef.current.scrollLeft = 0;
  }, [serviceMode]);

  const carouselGo = (idx: number) => {
    const el = carouselRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(services.length - 1, idx));
    const cardW = el.scrollWidth / services.length;
    el.scrollTo({ left: clamped * cardW, behavior: 'smooth' });
    setCIdx(clamped);
  };

  const handleCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el) return;
    const cardW = el.scrollWidth / services.length;
    setCIdx(Math.round(el.scrollLeft / cardW));
  };

  const openCaseStudy = (id: string) => {
    window.dispatchEvent(new CustomEvent('open-case-study', { detail: { id } }));
  };

  const MOST_REQUESTED_B2B = ['lead-gen', 's-marketing', 'automation'];
  const MOST_REQUESTED_B2C = ['preview', 'visibilita', 'sponsorizzazione'];

  const renderCard = (service: (typeof services)[0]) => {
    const ICONS = serviceMode === 'b2b' ? B2B_ICONS : B2C_ICONS;
    const ServiceIcon = ICONS[service.id];
    return (
      <Card
        className="border-border bg-card transition-all duration-300 overflow-hidden flex flex-col h-full"
        data-testid={`service-card-${service.id}`}
        onMouseEnter={e => {
          (e.currentTarget as HTMLElement).style.borderColor = c.border;
          (e.currentTarget as HTMLElement).style.boxShadow = `0 12px 40px ${c.shadow}`;
          (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)';
        }}
        onMouseLeave={e => {
          (e.currentTarget as HTMLElement).style.borderColor = '';
          (e.currentTarget as HTMLElement).style.boxShadow = '';
          (e.currentTarget as HTMLElement).style.transform = '';
        }}
      >
        <div style={{ height: '3px', background: `linear-gradient(90deg, ${c.hex}, transparent 80%)` }} />
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-2 mb-3">
            {ServiceIcon && (
              <div className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0" style={{ background: c.light }}>
                <ServiceIcon className="w-5 h-5" style={{ color: c.text }} />
              </div>
            )}
            {((serviceMode === 'b2b' && MOST_REQUESTED_B2B.includes(service.id)) ||
              (serviceMode === 'b2c' && MOST_REQUESTED_B2C.includes(service.id))) && (
              <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider shrink-0"
                style={{ background: 'rgba(255,0,122,0.12)', border: '1px solid rgba(255,0,122,0.30)', color: '#FF007A' }}>
                ★ Più richiesto
              </span>
            )}
          </div>
          <CardTitle className="text-xl font-bold leading-snug">{service.title}</CardTitle>
          <CardDescription className="font-semibold mt-1.5" style={{ color: c.text }}>
            {service.tagline}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col flex-1 pt-0">
          <p className="text-sm text-muted-foreground mb-5 line-clamp-3">{service.description}</p>
          <ul className="space-y-2.5 flex-1">
            {service.items.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-foreground/80">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: c.hex }} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-5 pt-4 border-t border-border">
            {service.id === 's-marketing' ? (
              <button
                className="flex items-center justify-between w-full px-4 py-2.5 rounded-xl text-sm font-bold transition-all duration-200"
                style={{ background: c.light, color: c.text, border: `1px solid ${c.border}`, cursor: 'default' }}
              >
                <span>Scopri l'approccio S-Marketing</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            ) : service.id === 'lead-gen' ? (
              <button
                onClick={() => openCaseStudy('multinazionale')}
                className="flex items-center justify-between w-full px-4 py-2.5 rounded-xl text-sm font-bold transition-all duration-200"
                style={{ background: c.light, color: c.text, border: `1px solid ${c.border}` }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.background = c.hex;
                  (e.currentTarget as HTMLElement).style.color = '#fff';
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 4px 16px ${c.shadow}`;
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.background = c.light;
                  (e.currentTarget as HTMLElement).style.color = c.text;
                  (e.currentTarget as HTMLElement).style.boxShadow = '';
                }}
              >
                <span>Dai un'occhiata al caso studio</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            ) : service.id === 'automation' ? (
              <button
                onClick={() => openCaseStudy('cybersecurity')}
                className="flex items-center justify-between w-full px-4 py-2.5 rounded-xl text-sm font-bold transition-all duration-200"
                style={{ background: c.light, color: c.text, border: `1px solid ${c.border}` }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.background = c.hex;
                  (e.currentTarget as HTMLElement).style.color = '#fff';
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 4px 16px ${c.shadow}`;
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.background = c.light;
                  (e.currentTarget as HTMLElement).style.color = c.text;
                  (e.currentTarget as HTMLElement).style.boxShadow = '';
                }}
              >
                <span>Dai un'occhiata al caso studio</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            ) : (
              <a
                href="#contact"
                onClick={e => { e.preventDefault(); scrollToSection('contact'); }}
                className="flex items-center justify-between w-full px-4 py-2.5 rounded-xl text-sm font-bold transition-all duration-200"
                style={{ background: c.light, color: c.text, border: `1px solid ${c.border}` }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.background = c.hex;
                  (e.currentTarget as HTMLElement).style.color = '#fff';
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 4px 16px ${c.shadow}`;
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.background = c.light;
                  (e.currentTarget as HTMLElement).style.color = c.text;
                  (e.currentTarget as HTMLElement).style.boxShadow = '';
                }}
              >
                <span>Parliamone</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>
            )}
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <section id="services" aria-label="Servizi di Digital Marketing offerti da CORAJE" className="py-16 md:py-24 bg-muted/30 scroll-mt-32 md:scroll-mt-44">
      <div className="container mx-auto px-4 max-w-6xl">

        {/* Header */}
        <div className="text-center mb-10 md:mb-14">
          <p className="text-[#C2006A] font-semibold uppercase tracking-widest text-sm mb-3">Le esigenze</p>
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-foreground tracking-tight" data-testid="services-title">
            Servizi di Digital Marketing e Lead Generation
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Per aziende che hanno il coraggio nel DNA.
          </p>

          {/* Tab pills - synchronized with navbar */}
          <div className="flex justify-center">
            <div className="inline-flex p-1 bg-muted rounded-full gap-1">
              {([
                { key: 'b2b' as ServiceMode, label: 'B2B - Aziende',     shortLabel: 'B2B',   Icon: Building2 },
                { key: 'b2c' as ServiceMode, label: 'B2C - Attività locali', shortLabel: 'B2C',   Icon: Store },
              ] as const).map(({ key, label, shortLabel, Icon }) => {
                const isActive = serviceMode === key;
                const col = COLORS[key];
                return (
                  <button
                    key={key}
                    onClick={() => onServiceModeChange(key)}
                    data-testid={`tab-${key}`}
                    className="inline-flex items-center gap-2 rounded-full px-4 sm:px-5 py-2.5 text-sm font-medium transition-all duration-300"
                    style={isActive ? {
                      background: col.light,
                      color: col.text,
                      boxShadow: `0 2px 12px ${col.shadow}`,
                    } : {
                      color: undefined,
                    }}
                  >
                    <Icon className="w-3.5 h-3.5" style={{ color: isActive ? col.text : undefined }} />
                    <span className="sm:hidden">{shortLabel}</span>
                    <span className="hidden sm:inline">{label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* B2B intro banner */}
        {serviceMode === 'b2b' && (
          <div
            className="relative rounded-2xl md:rounded-3xl overflow-hidden mb-8 border anim-fade-up"
            style={{ borderColor: c.border, background: c.light }}
          >
            <div className="absolute right-0 top-0 bottom-0 w-2/5 hidden md:block pointer-events-none select-none" style={{ maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.55) 45%)', WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.55) 45%)' }}>
              <picture>
                <source srcSet="/abstract-pipeline.webp" type="image/webp" />
                <img src="/abstract-pipeline.png" alt="" width={640} height={480} loading="lazy" decoding="async" className="w-full h-full object-cover" style={{ opacity: 0.75 }} />
              </picture>
            </div>
            <div className="relative px-6 md:px-10 py-7 md:py-9 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <p className="font-semibold uppercase tracking-widest text-xs mb-2" style={{ color: c.text }}>
                  Il metodo
                </p>
                <h3 className="text-foreground text-2xl md:text-3xl font-bold mb-2 leading-snug">
                  Niente campagne spot.<br className="hidden md:block" /> Solo risultati che restano.
                </h3>
                <p className="text-muted-foreground text-base max-w-xl">
                  Per aziende B2B che vogliono crescere davvero: costruiamo{" "}
                  <strong className="text-foreground">strategie su misura orientate ai lead qualificati</strong>, con metriche chiare e nessuno spreco di budget.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                {[
                  {
                    label: "Lead Qualificati",
                    icon: (
                      <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" />
                      </svg>
                    ),
                  },
                  {
                    label: "ROI Misurabile",
                    icon: (
                      <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" /><polyline points="16 7 22 7 22 13" />
                      </svg>
                    ),
                  },
                  {
                    label: "Approccio Concreto",
                    icon: (
                      <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 12l2 2 4-4" /><circle cx="12" cy="12" r="10" />
                      </svg>
                    ),
                  },
                ].map(({ label, icon }) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold rounded-full px-3 py-1.5 border bg-card"
                    style={{ color: c.text, borderColor: c.border }}
                  >
                    {icon}
                    {label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* B2C intro banner */}
        {serviceMode === 'b2c' && (
          <div
            className="relative rounded-2xl md:rounded-3xl overflow-hidden mb-8 border anim-fade-up"
            style={{ borderColor: c.border, background: c.light }}
          >
            <div className="absolute right-0 top-0 bottom-0 w-2/5 hidden md:block pointer-events-none select-none" style={{ maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.55) 45%)', WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.55) 45%)' }}>
              <picture>
                <source srcSet="/abstract-b2c.webp" type="image/webp" />
                <img src="/abstract-b2c.png" alt="" width={640} height={480} loading="lazy" decoding="async" className="w-full h-full object-cover" style={{ opacity: 0.75 }} />
              </picture>
            </div>
            <div className="relative px-6 md:px-10 py-7 md:py-9 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <p className="font-semibold uppercase tracking-widest text-xs mb-2" style={{ color: c.text }}>
                  Il metodo
                </p>
                <h3 className="text-foreground text-2xl md:text-3xl font-bold mb-2 leading-snug">
                  Il tuo sito. Prima lo vedi,<br className="hidden md:block" /> poi decidi.
                </h3>
                <p className="text-muted-foreground text-base max-w-xl">
                  Per ristoranti, parrucchieri, dentisti, palestre e artigiani: realizziamo una{" "}
                  <strong className="text-foreground">preview gratuita e reale in 24h</strong>, senza acconto, senza impegno.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                {[
                  {
                    label: "24h Preview",
                    icon: (
                      <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                      </svg>
                    ),
                  },
                  {
                    label: "0€ Anticipo",
                    icon: (
                      <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                      </svg>
                    ),
                  },
                  {
                    label: "Nessun Impegno",
                    icon: (
                      <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 9.9-1" />
                      </svg>
                    ),
                  },
                ].map(({ label, icon }) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold rounded-full px-3 py-1.5 border bg-card"
                    style={{ color: c.text, borderColor: c.border }}
                  >
                    {icon}
                    {label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Mobile carousel */}
        <div className="md:hidden mb-2">
          <div
            ref={carouselRef}
            onScroll={handleCarouselScroll}
            className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-2 -mx-4 px-4"
            style={{ scrollbarWidth: 'none' } as CSSProperties}
          >
            {services.map((service) => (
              <div key={service.id} className="snap-start shrink-0" style={{ width: 'calc(100vw - 2.5rem)' }}>
                {renderCard(service)}
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between mt-4 px-1">
            <button
              onClick={() => carouselGo(cIdx - 1)}
              disabled={cIdx === 0}
              className="w-9 h-9 rounded-full border border-border bg-card flex items-center justify-center transition-all disabled:opacity-30"
              aria-label="Servizio precedente"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-1.5 items-center">
              {services.map((_, i) => (
                <button
                  key={i}
                  onClick={() => carouselGo(i)}
                  aria-label={`Servizio ${i + 1}`}
                  className="h-1.5 rounded-full transition-all duration-300"
                  style={{ width: i === cIdx ? '1.75rem' : '0.375rem', background: i === cIdx ? c.hex : 'rgba(0,0,0,0.15)' }}
                />
              ))}
            </div>
            <button
              onClick={() => carouselGo(cIdx + 1)}
              disabled={cIdx === services.length - 1}
              className="w-9 h-9 rounded-full border border-border bg-card flex items-center justify-center transition-all disabled:opacity-30"
              aria-label="Servizio successivo"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Desktop grid */}
        <div className="sr-grid hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div key={service.id}>{renderCard(service)}</div>
          ))}
        </div>

        {/* B2B sector strip */}
        {serviceMode === 'b2b' && (
          <div className="mt-6 rounded-2xl border border-border bg-card px-6 md:px-10 py-7 anim-fade-up anim-fade-up-d2">
            <p className="text-center font-bold text-foreground text-xl md:text-2xl mb-1">
              Specializzazione settoriale
            </p>
            <p className="text-center text-muted-foreground text-sm mb-6">
              Esperienza diretta nei mercati più esigenti.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {[
                { label: 'Software House', Icon: Code2 },
                { label: 'Cybersecurity',  Icon: ShieldCheck },
                { label: 'Finance',        Icon: TrendingUp },
                { label: 'Farma',          Icon: FlaskConical },
                { label: 'Formazione',     Icon: GraduationCap },
                { label: 'Startup',        Icon: Rocket },
              ].map(({ label, Icon }, i) => (
                <div
                  key={label}
                  className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-muted/40 py-5 px-3 transition-all duration-300 cursor-default anim-scale-in"
                  style={{ animationDelay: `${0.24 + i * 0.07}s` }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.borderColor = c.border;
                    (e.currentTarget as HTMLElement).style.boxShadow = `0 8px 30px ${c.shadow}`;
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.borderColor = '';
                    (e.currentTarget as HTMLElement).style.boxShadow = '';
                  }}
                >
                  <span
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ background: c.light }}
                  >
                    <Icon className="w-5 h-5" style={{ color: c.text }} />
                  </span>
                  <span className="text-xs font-semibold text-foreground text-center leading-tight">{label}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* B2B CTA */}
        {serviceMode === 'b2b' && (
          <div className="mt-6 text-center anim-fade-up anim-fade-up-d3">
            <a
              href="#contact"
              onClick={e => { e.preventDefault(); scrollToSection('contact'); }}
              className="inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-bold text-gray-900 transition-all duration-300 hover:scale-105 anim-pulse-glow"
              style={{ background: c.hex, ['--glow-color' as string]: c.shadow }}
            >
              Vuoi ottenere più risultati?
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        )}

        {/* B2C process strip */}
        {serviceMode === 'b2c' && (
          <div className="mt-6 rounded-2xl border border-border bg-card px-6 md:px-10 py-7 anim-fade-up anim-fade-up-d1">
            {/* Settori */}
            <div className="mt-8">
              <p className="text-center font-bold text-foreground text-xl md:text-2xl mb-1">
                Perfetto per ogni realtà locale
              </p>
              <p className="text-center text-muted-foreground text-sm mb-6">
                Il nostro metodo si adatta alle esigenze specifiche di ogni settore.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { label: 'Ristoranti',         Icon: Utensils },
                  { label: 'Parrucchieri',       Icon: Scissors },
                  { label: 'Dentisti',           Icon: Stethoscope },
                  { label: 'Palestre',           Icon: Dumbbell },
                  { label: 'Artigiani',          Icon: Hammer },
                  { label: 'Agenzie Immobiliari',Icon: Home },
                  { label: 'B&B',                Icon: BedDouble },
                  { label: 'Altre Attività',     Icon: LayoutGrid },
                ].map(({ label, Icon }, i) => (
                  <div
                    key={label}
                    className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-muted/40 py-5 px-3 transition-all duration-300 cursor-default anim-scale-in"
                    style={{ animationDelay: `${0.12 + i * 0.06}s` }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLElement).style.borderColor = c.border;
                      (e.currentTarget as HTMLElement).style.boxShadow = `0 8px 30px ${c.shadow}`;
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLElement).style.borderColor = '';
                      (e.currentTarget as HTMLElement).style.boxShadow = '';
                    }}
                  >
                    <span
                      className="w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-200"
                      style={{ background: c.light }}
                    >
                      <Icon className="w-5 h-5" style={{ color: c.text }} />
                    </span>
                    <span className="text-xs font-semibold text-foreground text-center leading-tight">{label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="mt-6 text-center">
              <a
                href="https://wa.me/393457020270"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-bold text-white transition-all duration-300 hover:scale-105 anim-pulse-glow"
                style={{ background: c.hex, ['--glow-color' as string]: c.shadow }}
              >
                Richiedi la tua preview gratuita
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
