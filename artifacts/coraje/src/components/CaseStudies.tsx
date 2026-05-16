import { useRef, useState, useEffect } from "react";
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight, Code2, ShieldCheck, Utensils, Hammer } from "lucide-react";
import type { ComponentType, SVGProps, CSSProperties } from "react";

type LucideIcon = ComponentType<SVGProps<SVGSVGElement> & { className?: string }>;

/* ─── Tag colour config ────────────────────────────────────────── */
const TAG_STYLES = {
  b2c: {
    bg: "bg-amber-50 dark:bg-amber-950/40",
    border: "border-amber-300 dark:border-amber-700",
    text: "text-amber-700 dark:text-amber-400",
    dot: "bg-amber-500",
    label: "B2C",
  },
  b2b: {
    bg: "bg-violet-50 dark:bg-violet-950/40",
    border: "border-violet-300 dark:border-violet-700",
    text: "text-violet-700 dark:text-violet-400",
    dot: "bg-violet-500",
    label: "B2B",
  },
} as const;

/* ─── Data ──────────────────────────────────────────────────────── */

const softwareHouse = {
  type: "b2b" as const,
  sector: "Software ERP · Multinazionale",
  client: "Software House Multinazionale",
  subtitle: "Lead Generation B2B tramite LinkedIn Ads per generare pipeline qualificata e opportunità commerciali concrete",
  Icon: Code2 as LucideIcon,
  iconBg: "linear-gradient(135deg,rgba(157,0,255,0.18),rgba(255,0,122,0.14))",
  iconColor: "#9D00FF",
  gradient: "from-[#9D00FF] to-[#FF007A]",
  barColor: "from-[#9D00FF] to-[#FF007A]",
  ctaBg: "linear-gradient(90deg,#9D00FF,#FF007A)",
  ctaShadow: "rgba(157,0,255,0.35)",
  ctaLabel: "Vuoi generare opportunità commerciali concrete?",
  hoverShadow: "0 8px 40px rgba(157,0,255,0.18), 0 2px 8px rgba(0,0,0,0.08)",
  numberBg: "linear-gradient(135deg,#9D00FF,#FF007A)",
  tileBg: "linear-gradient(135deg,rgba(157,0,255,0.10),rgba(255,0,122,0.07))",
  tileBorder: "rgba(157,0,255,0.22)",
  objective:
    "Generare lead altamente qualificati per il team sales attraverso campagne LinkedIn Ads rivolte a decision maker e PMI interessate a soluzioni software ERP.",
  interventions: [
    "Strategia LinkedIn Document Ads con lead magnet premium (Ebook)",
    "Segmentazione avanzata per ruolo, settore e dimensione aziendale",
    "A/B test su 6 copy e 3 creatività differenti",
    "Ottimizzazione continua di targeting, messaggi e funnel di conversione",
  ],
  budget: "8.000 €",
  metrics: [
    { value: "45.000 €", label: "Pipeline commerciale generata" },
    { value: "10.000 €", label: "Closed-won nei primi 6 mesi" },
    { value: "90 €", label: "CPL medio" },
    { value: "80%", label: "Conversione MQL → SQL" },
  ],
  extras: [] as string[],
};

const cybersecurity = {
  type: "b2b" as const,
  sector: "Cybersecurity · PMI & Enterprise",
  client: "Azienda Cybersecurity",
  subtitle: "Marketing Automation e Lead Nurturing per trasformare il database in pipeline commerciale qualificata",
  Icon: ShieldCheck as LucideIcon,
  iconBg: "linear-gradient(135deg,rgba(255,94,0,0.18),rgba(157,0,255,0.14))",
  iconColor: "#FF5E00",
  gradient: "from-[#FF5E00] to-[#9D00FF]",
  barColor: "from-[#FF5E00] to-[#9D00FF]",
  ctaBg: "linear-gradient(90deg,#FF5E00,#9D00FF)",
  ctaShadow: "rgba(255,94,0,0.32)",
  ctaLabel: "Hai la necessità di segmentare il tuo database?",
  hoverShadow: "0 8px 40px rgba(255,94,0,0.15), 0 2px 8px rgba(0,0,0,0.08)",
  numberBg: "linear-gradient(135deg,#FF5E00,#9D00FF)",
  tileBg: "linear-gradient(135deg,rgba(255,94,0,0.10),rgba(157,0,255,0.07))",
  tileBorder: "rgba(255,94,0,0.22)",
  objective:
    "Strutturare un sistema di marketing automation avanzato per segmentare il database esistente, attivare percorsi di lead nurturing personalizzati e supportare il team sales con lead progressivamente qualificati.",
  interventions: [
    "Pulizia e normalizzazione completa del database CRM",
    "Segmentazione avanzata per cluster: Buyer Persona IT / CEO / AD",
    "Progettazione funnel nurturing TOFU / MOFU / BOFU",
    "Creazione DEM, Lead Magnet e workflow automation per ogni fase del buyer journey",
    "Implementazione modello di lead scoring multi-step",
  ],
  budget: null as string | null,
  metrics: [
    { value: "8.500", label: "Record ripuliti e standardizzati" },
    { value: "92%", label: "Database segmentato per buyer persona" },
    { value: "−28%", label: "Record non validi / duplicati eliminati" },
    { value: "9", label: "Workflow automation implementati" },
  ],
  extras: [
    "15 Lead Magnet / DEM progettati",
    "Funnel TOFU / MOFU / BOFU strutturato",
    "Lead scoring multi-step per qualificazione automatica",
  ],
};

const marrakech = {
  type: "b2c" as const,
  sector: "Ristorazione · Pisa",
  client: "Ristorante Marrakech",
  subtitle: "Esperienza digitale immersiva progettata per valorizzare la cultura marocchina e attrarre il pubblico locale",
  gradient: "from-[#F59E0B] via-[#FF5E00] to-[#FF007A]",
  barColor: "from-[#F59E0B] to-[#FF5E00]",
  objective:
    "Trasformare il sito web in uno strumento capace di comunicare l'autenticità dell'esperienza marocchina, differenziandolo dai competitor e incentivando nuove visite in sede.",
  interventions: [
    "Visual storytelling ispirato all'estetica e all'identità culturale marocchina",
    "Struttura immersiva per trasmettere atmosfera, tradizione e unicità gastronomica",
    "Percorso menu e prenotazione ottimizzato per favorire conversioni rapide",
    "Integrazione mappa, contatti e CTA per facilitare la visita del pubblico locale",
  ],
  results: [
    "Brand posizionato come esperienza etnica autentica",
    "Maggiore percezione di valore rispetto ai competitor locali",
    "Identità culturale coerente online e offline",
    "Funnel ottimizzato: da interesse online a prenotazione reale",
  ],
};

/* ─── Tag component ─────────────────────────────────────────────── */
function TypeTag({ type, sector }: { type: "b2c" | "b2b"; sector: string }) {
  const s = TAG_STYLES[type];
  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border ${s.bg} ${s.border} ${s.text}`}>
        <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
        {s.label}
      </span>
      <span className="text-muted-foreground text-xs">{sector}</span>
    </div>
  );
}

/* ─── B2B card ───────────────────────────────────────────────────── */
function B2BCard({ c, testId }: { c: typeof softwareHouse | typeof cybersecurity; testId: string }) {
  const Icon = c.Icon;
  return (
    <div
      className="relative bg-card border border-border rounded-3xl overflow-hidden flex flex-col h-full transition-all duration-300"
      data-testid={testId}
      style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.boxShadow = c.hoverShadow;
        (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)";
        (e.currentTarget as HTMLElement).style.borderColor = c.tileBorder;
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 24px rgba(0,0,0,0.06)";
        (e.currentTarget as HTMLElement).style.transform = "";
        (e.currentTarget as HTMLElement).style.borderColor = "";
      }}
    >
      <div className={`h-1.5 w-full bg-gradient-to-r ${c.barColor}`} />

      <div className="p-6 md:p-7 flex flex-col gap-5 flex-1">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-2 flex-1">
            <TypeTag type={c.type} sector={c.sector} />
            <h3 className="text-xl font-black text-foreground leading-snug">{c.client}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{c.subtitle}</p>
            {c.budget && (
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="text-xs text-muted-foreground">Budget investito:</span>
                <span
                  className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 rounded-full border"
                  style={{
                    background: "linear-gradient(90deg,rgba(157,0,255,0.10),rgba(255,0,122,0.10))",
                    borderColor: "rgba(157,0,255,0.30)",
                    color: "#9D00FF",
                  }}
                >
                  💰 {c.budget}
                </span>
              </div>
            )}
          </div>
          <div
            className="shrink-0 w-13 h-13 rounded-2xl flex items-center justify-center p-3"
            style={{ background: c.iconBg }}
            aria-hidden="true"
          >
            <Icon className="w-6 h-6" style={{ color: c.iconColor }} />
          </div>
        </div>

        {/* Obiettivo */}
        <div>
          <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground mb-1.5">Obiettivo</p>
          <p className="text-sm text-muted-foreground leading-relaxed italic">{c.objective}</p>
        </div>

        {/* Intervento */}
        <div>
          <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground mb-2">Intervento</p>
          <ul className="flex flex-col gap-1.5">
            {c.interventions.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                <span
                  className="mt-0.5 shrink-0 w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-black text-white"
                  style={{ background: c.numberBg }}
                >
                  {i + 1}
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Metrics */}
        <div className="mt-auto pt-4 border-t border-border">
          <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground mb-3">Risultati ottenuti</p>
          <div className="grid grid-cols-2 gap-2">
            {c.metrics.map((m, i) => (
              <div
                key={i}
                className="rounded-2xl p-3 border text-center"
                style={{ background: c.tileBg, borderColor: c.tileBorder }}
              >
                <p className={`text-xl font-black bg-gradient-to-r ${c.gradient} bg-clip-text text-transparent leading-tight`}>
                  {m.value}
                </p>
                <p className="text-muted-foreground text-[10px] leading-tight mt-0.5">{m.label}</p>
              </div>
            ))}
          </div>

          {c.extras.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3">
              {c.extras.map((e, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1 text-[11px] text-muted-foreground border rounded-full px-2.5 py-0.5"
                  style={{ background: c.tileBg, borderColor: c.tileBorder }}
                >
                  <CheckCircle2 className="w-3 h-3 shrink-0" style={{ color: c.iconColor }} />
                  {e}
                </span>
              ))}
            </div>
          )}

          <div className="mt-4">
            <a
              href="#contact"
              className="flex items-center justify-between w-full px-4 py-3 rounded-2xl text-sm font-bold text-white transition-all duration-200 hover:brightness-110 hover:scale-[1.02] active:scale-[0.98]"
              style={{ background: c.ctaBg, boxShadow: `0 4px 18px ${c.ctaShadow}` }}
            >
              <span>{c.ctaLabel}</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Marrakech B2C featured card ────────────────────────────────── */
function MarrakechCard() {
  const c = marrakech;
  return (
    <div
      className="relative bg-card border border-border rounded-3xl overflow-hidden h-full transition-all duration-300"
      data-testid="case-card-3"
      style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 40px rgba(245,158,11,0.18), 0 2px 8px rgba(0,0,0,0.08)";
        (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)";
        (e.currentTarget as HTMLElement).style.borderColor = "rgba(245,158,11,0.35)";
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 24px rgba(0,0,0,0.06)";
        (e.currentTarget as HTMLElement).style.transform = "";
        (e.currentTarget as HTMLElement).style.borderColor = "";
      }}
    >
      <div className={`h-1.5 w-full bg-gradient-to-r ${c.barColor}`} />

      <div className="p-6 md:p-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
          <div className="flex flex-col gap-3">
            <TypeTag type={c.type} sector={c.sector} />
            <h3 className="text-2xl md:text-3xl font-black text-foreground leading-tight">{c.client}</h3>
            <p className="text-muted-foreground text-sm md:text-base leading-relaxed max-w-xl">{c.subtitle}</p>
          </div>
          <div
            className="shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center"
            style={{ background: "linear-gradient(135deg,rgba(245,158,11,0.18),rgba(255,94,0,0.14))" }}
            aria-hidden="true"
          >
            <Utensils className="w-7 h-7 md:w-9 md:h-9" style={{ color: "#F59E0B" }} />
          </div>
        </div>

        {/* Two-column body */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          <div className="flex flex-col gap-5">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground mb-2">Obiettivo</p>
              <p className="text-sm text-muted-foreground leading-relaxed italic">{c.objective}</p>
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground mb-3">Intervento</p>
              <ul className="flex flex-col gap-2">
                {c.interventions.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                    <span
                      className="mt-0.5 shrink-0 w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-black text-white"
                      style={{ background: "linear-gradient(135deg,#F59E0B,#FF5E00)" }}
                    >
                      {i + 1}
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col">
            <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground mb-3">Risultati ottenuti</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
              {c.results.map((r, i) => (
                <div
                  key={i}
                  className="flex items-start gap-2.5 rounded-2xl p-3.5 border"
                  style={{
                    background: "linear-gradient(135deg,rgba(245,158,11,0.08),rgba(255,94,0,0.05))",
                    borderColor: "rgba(245,158,11,0.25)",
                  }}
                >
                  <CheckCircle2 className="shrink-0 mt-0.5 w-4 h-4" style={{ color: "#F59E0B" }} />
                  <p className="text-sm text-foreground font-medium leading-snug">{r}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-col gap-3">
              <a
                href="https://ristorante-marrakech-altopascio.it/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between w-full px-4 py-3 rounded-2xl text-sm font-semibold transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] border"
                style={{
                  color: "#F59E0B",
                  borderColor: "rgba(245,158,11,0.35)",
                  background: "rgba(245,158,11,0.07)",
                }}
              >
                <span>Vedi il sito →  ristorante-marrakech-altopascio.it</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>
              <a
                href="#contact"
                className="flex items-center justify-between w-full px-4 py-3 rounded-2xl text-sm font-bold text-white transition-all duration-200 hover:brightness-110 hover:scale-[1.02] active:scale-[0.98]"
                style={{
                  background: "linear-gradient(90deg,#F59E0B,#FF5E00)",
                  boxShadow: "0 4px 18px rgba(245,158,11,0.35)",
                }}
              >
                <span>Vuoi un risultato simile per la tua attività?</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Siti in costruzione slideshow ─────────────────────────────── */
const WIP_SITES = [
  { name: "SalsaFactory",  img: "/preview-salsafactory.png",  desc: "Scuola di ballo – landing page & promozioni" },
  { name: "Apinath",       img: "/preview-apinath.png",       desc: "E-commerce miele di Sardegna" },
  { name: "Turini Rental", img: "/preview-turini-rental.png", desc: "Servizio NCC premium in Toscana" },
];

function WipSites() {
  const [active, setActive] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const go = (i: number) => {
    setActive((i + WIP_SITES.length) % WIP_SITES.length);
  };

  useEffect(() => {
    timerRef.current = setInterval(() => setActive(a => (a + 1) % WIP_SITES.length), 3800);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, []);

  const site = WIP_SITES[active];

  return (
    <div className="mt-14 md:mt-20">
      {/* Header */}
      <div className="text-center mb-8">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-3"
          style={{ background: "rgba(157,0,255,0.10)", color: "#9D00FF" }}>
          <Hammer className="w-3.5 h-3.5" /> In costruzione
        </span>
        <h3 className="text-2xl md:text-3xl font-bold text-foreground tracking-tight">
          Siti web in lavorazione
        </h3>
        <p className="text-muted-foreground text-sm mt-2 max-w-md mx-auto">
          Progetti attivi realizzati da CORAJE — presto online.
        </p>
      </div>

      {/* Slideshow */}
      <div className="relative max-w-3xl mx-auto">
        {/* Card */}
        <div
          className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-md transition-all duration-500"
          style={{ boxShadow: "0 4px 32px rgba(157,0,255,0.10)" }}
        >
          {/* Screenshot */}
          <div className="relative overflow-hidden" style={{ aspectRatio: "16/7" }}>
            <img
              key={site.img}
              src={site.img}
              alt={`Preview sito ${site.name} – realizzato da CORAJE Digital Marketing`}
              className="w-full h-full object-cover object-top transition-opacity duration-500"
              style={{ opacity: 1 }}
              loading="lazy"
              decoding="async"
            />
            {/* Gradient overlay bottom */}
            <div className="absolute inset-x-0 bottom-0 h-16 pointer-events-none"
              style={{ background: "linear-gradient(to top, rgba(0,0,0,0.45), transparent)" }} />
            {/* Badge overlay */}
            <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-white"
              style={{ background: "rgba(0,0,0,0.55)", backdropFilter: "blur(6px)" }}>
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse inline-block" />
              In costruzione
            </span>
          </div>

          {/* Info row */}
          <div className="flex items-center justify-between px-5 py-4">
            <div>
              <p className="font-bold text-foreground text-base leading-tight">{site.name}</p>
              <p className="text-muted-foreground text-xs mt-0.5">{site.desc}</p>
            </div>
            {/* Dot nav */}
            <div className="flex items-center gap-1.5">
              {WIP_SITES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => go(i)}
                  aria-label={`Vai a ${WIP_SITES[i].name}`}
                  className="rounded-full transition-all duration-300"
                  style={{
                    width: i === active ? 20 : 8,
                    height: 8,
                    background: i === active ? "#9D00FF" : "rgba(157,0,255,0.25)",
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Arrow prev */}
        <button
          onClick={() => go(active - 1)}
          aria-label="Progetto precedente"
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-5 md:-translate-x-6 w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center shadow-sm hover:border-[#9D00FF] transition-all"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        {/* Arrow next */}
        <button
          onClick={() => go(active + 1)}
          aria-label="Progetto successivo"
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-5 md:translate-x-6 w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center shadow-sm hover:border-[#9D00FF] transition-all"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

/* ─── Mobile carousel dots ──────────────────────────────────────── */
function CarouselDots({ total, active, onGo, accentColor }: { total: number; active: number; onGo: (i: number) => void; accentColor: string }) {
  return (
    <div className="flex gap-1.5 items-center">
      {Array.from({ length: total }).map((_, i) => (
        <button
          key={i}
          onClick={() => onGo(i)}
          aria-label={`Vai al caso ${i + 1}`}
          className="h-1.5 rounded-full transition-all duration-300"
          style={{ width: i === active ? '1.75rem' : '0.375rem', background: i === active ? accentColor : 'rgba(0,0,0,0.18)' }}
        />
      ))}
    </div>
  );
}

/* ─── Section ───────────────────────────────────────────────────── */
export function CaseStudies() {
  const cases = [
    { id: "software", node: <B2BCard c={softwareHouse} testId="case-card-1" /> },
    { id: "cyber",    node: <B2BCard c={cybersecurity}  testId="case-card-2" /> },
    { id: "marrakech",node: <MarrakechCard /> },
  ];
  const total = cases.length;
  const carouselRef = useRef<HTMLDivElement>(null);
  const [cIdx, setCIdx] = useState(0);

  const scrollTo = (idx: number) => {
    const el = carouselRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(total - 1, idx));
    const cardW = el.scrollWidth / total;
    el.scrollTo({ left: clamped * cardW, behavior: "smooth" });
    setCIdx(clamped);
  };

  const handleScroll = () => {
    const el = carouselRef.current;
    if (!el) return;
    const cardW = el.scrollWidth / total;
    setCIdx(Math.round(el.scrollLeft / cardW));
  };

  return (
    <section id="case-study" aria-label="Case study CORAJE – risultati concreti" className="py-16 md:py-24 bg-muted/20">
      <div className="container mx-auto px-4 max-w-6xl">

        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-[#C2006A] font-semibold uppercase tracking-widest text-sm mb-3">Risultati concreti</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground tracking-tight mb-4" data-testid="cases-title">
            Case Study: Lead Generation e Digital Marketing B2B
          </h2>
          <p className="text-muted-foreground font-light text-lg max-w-xl mx-auto">
            Strategie reali, clienti reali, risultati misurabili.
          </p>
          <div className="flex items-center justify-center gap-4 mt-6 flex-wrap">
            {(["b2b", "b2c"] as const).map((type) => {
              const s = TAG_STYLES[type];
              return (
                <span key={type} className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full border ${s.bg} ${s.border} ${s.text}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
                  {type === "b2b" ? "B2B – Aziende" : "B2C – Attività locali"}
                </span>
              );
            })}
          </div>
        </div>

        {/* ── Mobile carousel ── */}
        <div className="md:hidden mb-8">
          <div
            ref={carouselRef}
            onScroll={handleScroll}
            className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-2 -mx-4 px-4"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" } as CSSProperties}
          >
            {cases.map(({ id, node }) => (
              <div key={id} className="snap-start shrink-0" style={{ width: "calc(100vw - 2.5rem)" }}>
                {node}
              </div>
            ))}
          </div>
          {/* Carousel controls */}
          <div className="flex items-center justify-between mt-4 px-1">
            <button
              onClick={() => scrollTo(cIdx - 1)}
              disabled={cIdx === 0}
              className="w-9 h-9 rounded-full border border-border bg-card flex items-center justify-center transition-all disabled:opacity-30"
              aria-label="Caso precedente"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <CarouselDots total={total} active={cIdx} onGo={scrollTo} accentColor="#9D00FF" />
            <button
              onClick={() => scrollTo(cIdx + 1)}
              disabled={cIdx === total - 1}
              className="w-9 h-9 rounded-full border border-border bg-card flex items-center justify-center transition-all disabled:opacity-30"
              aria-label="Caso successivo"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* ── Desktop: 2-col grid + full-width ── */}
        <div className="hidden md:block">
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <B2BCard c={softwareHouse} testId="case-card-1" />
            <B2BCard c={cybersecurity} testId="case-card-2" />
          </div>
          <MarrakechCard />
        </div>

        <WipSites />

      </div>
    </section>
  );
}
