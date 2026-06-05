import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X, ExternalLink, CheckCircle2, ChevronLeft, ChevronRight, Hammer, Download } from "lucide-react";
import { scrollToSection } from '@/lib/utils';

/* ─── Types ─────────────────────────────────────────────────────── */
interface CaseStudy {
  id: string;
  name: string;
  tag: string;
  photo: string;
  photoAlt: string;
  photoPosition?: string;
  description: string;
  results: string[];
  url?: string;
  pdf?: string;
  testId: string;
}

/* ─── B2C cases ─────────────────────────────────────────────────── */
const B2C_CASES: CaseStudy[] = [
  {
    id: "marrakech",
    name: "Ristorante Marrakech",
    tag: "BRAND EXPERIENCE + PRENOTAZIONI",
    photo: "/preview-marrakech.png",
    photoAlt: "Sito web Ristorante Marrakech Halale – progetto CORAJE Digital Marketing",
    description:
      "Sito immersivo per ristorazione con visual storytelling, menu dinamico e percorso prenotazione diretto da mobile e desktop.",
    results: [
      "Hero e identità visiva costruiti per valorizzare l'atmosfera del locale.",
      "Flusso menu + prenotazione pensato per aumentare richieste e conversioni.",
      "Sezioni mappa/contatti integrate per azione rapida e visita in sede.",
    ],
    url: "https://ristorante-marrakech-altopascio.it/",
    testId: "case-card-b2c-1",
  },
];

/* ─── B2B cases ─────────────────────────────────────────────────── */
const B2B_CASES: CaseStudy[] = [
  {
    id: "multinazionale",
    name: "Costruire pipeline globali",
    tag: "LEAD GENERATION B2B · LINKEDIN ADS",
    photo: "/case-pipeline-bg.png",
    photoAlt: "Lead Generation B2B ERP – costruire pipeline globali, case study CORAJE",
    description:
      "Strategia LinkedIn Ads su decision maker e PMI per generare pipeline qualificata: da 8.000 € investiti a 45.000 € di opportunità commerciali concrete in 6 mesi.",
    results: [
      "45.000 € di pipeline commerciale generata in 6 mesi.",
      "80% di conversione da MQL a SQL qualificato.",
      "CPL medio di 90 € con targeting su ruolo, settore e dimensione aziendale.",
    ],
    pdf: "/case-study-lead-generation-b2b.pdf",
    testId: "case-card-b2b-1",
  },
  {
    id: "cybersecurity",
    name: "Dal database alla pipeline",
    tag: "MARKETING AUTOMATION · CYBERSECURITY",
    photo: "/cybersecurity-pipeline.png",
    photoAlt: "Marketing Automation – Trasformare dati in pipeline per la Cybersecurity – CORAJE",
    photoPosition: "center 25%",
    description:
      "Sistema avanzato di marketing automation per trasformare un database grezzo in pipeline qualificata: segmentazione per buyer persona, funnel TOFU/MOFU/BOFU e lead scoring multi-step.",
    results: [
      "8.500 record standardizzati e resi utilizzabili per le campagne.",
      "92% del database segmentato accuratamente per buyer persona.",
      "9 workflow di automazione e 15 lead magnet progettati.",
    ],
    pdf: "/infografica-cybersecurity.png",
    testId: "case-card-b2b-2",
  },
  {
    id: "smarketing-growth",
    name: "S-Marketing & Growth Assessment",
    tag: "S-MARKETING · CRM · PIPELINE GROWTH",
    photo: "/abstract-pipeline.png",
    photoAlt: "S-Marketing & Growth Assessment – trasformare il CRM in motore di pipeline – CORAJE",
    photoPosition: "center 40%",
    description:
      "Trasformare il CRM da semplice database statico a un motore dinamico di generazione pipeline: standardizzazione dei dati, definizione di Buyer Personas strategiche (IT Manager e CIO) e integrazione di processi di S-Marketing per allineare Sales e Marketing.",
    results: [
      "Fondamenta (0-3 mesi): Data cleaning, segmentazione tecnica e definizione dei flussi di primo contatto.",
      "Automazione (3-6 mesi): Workflow di Welcome e Nurturing, Lead Scoring per prioritizzare i prospect.",
      "Allineamento (6-12 mesi): Passaggio certificato MQL→SQL e dashboard di monitoraggio condivise tra Sales e Marketing.",
      "Scalabilità (12+ mesi): Campagne multicanale e ottimizzazione continua dei KPI di conversione per una crescita costante e misurabile.",
    ],
    testId: "case-card-b2b-4",
  },
  {
    id: "altrefiamme",
    name: "Altrefiamme – Biomassa Digitale",
    tag: "BLOCKCHAIN · GREEN TECH · STARTUP",
    photo: "/altrefiamme-logo.png",
    photoAlt: "Altrefiamme – biomassa legnosa e Blockchain – case study CORAJE Digital Marketing",
    photoPosition: "center 30%",
    description:
      "Da Marketing Strategist in Altrefiamme: posizionamento e racconto di un progetto di Digital Transformation per la filiera della biomassa legnosa - tracciabilità Blockchain, IoT e Web3 per un settore più sostenibile e trasparente.",
    results: [
      "Posizionamento del brand e storytelling del progetto Blockchain & Web3.",
      "Presentato come case study al Master in Green Economy & digitalizzazione.",
      "Filiera legnosa tracciata dal bosco alle emissioni, certificata on-chain.",
    ],
    url: "https://www.altrefiamme.it/",
    pdf: "/case-study-altrefiamme.pdf",
    testId: "case-card-b2b-3",
  },
];

/* ─── Modal ─────────────────────────────────────────────────────── */
function CaseModal({ c, onClose }: { c: CaseStudy; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    const scrollY = window.scrollY;
    const prev = document.body.style.cssText;
    document.body.style.cssText = `position:fixed;top:-${scrollY}px;left:0;right:0;overflow-y:scroll;`;
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.cssText = prev;
      window.scrollTo({ top: scrollY, behavior: "instant" });
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 md:p-6"
      style={{ background: "rgba(0,0,0,0.72)", backdropFilter: "blur(6px)" }}
      role="dialog"
      aria-modal="true"
      aria-label={`Caso studio ${c.name}`}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl rounded-2xl overflow-hidden flex flex-col md:flex-row"
        style={{
          background: "#fff",
          boxShadow: "0 24px 80px rgba(0,0,0,0.50)",
          maxHeight: "92dvh",
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* ── Close btn ── */}
        <button
          onClick={onClose}
          aria-label="Chiudi"
          className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full flex items-center justify-center transition-all hover:scale-110"
          style={{ background: "rgba(0,0,0,0.55)", backdropFilter: "blur(4px)" }}
        >
          <X className="w-4 h-4 text-white" />
        </button>

        {/* ── Photo panel ── */}
        <div
          className="relative shrink-0 md:w-5/12"
          style={{ height: 200, minHeight: 200 }}
        >
          <img src={c.photo} alt={c.photoAlt} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: c.photoPosition ?? 'center' }} />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(10,12,30,0.92) 38%, rgba(10,12,30,0.12) 100%)" }} />
          <div className="absolute bottom-4 left-4 right-4">
            <span
              className="inline-block text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full text-white mb-2"
              style={{ background: "rgba(255,255,255,0.18)", backdropFilter: "blur(6px)", border: "1px solid rgba(255,255,255,0.22)" }}
            >
              {c.tag}
            </span>
            <p className="text-white font-black text-lg md:text-2xl leading-tight">{c.name}</p>
          </div>
        </div>

        {/* ── Content panel (scrollable) ── */}
        <div className="flex flex-col p-5 md:p-8 flex-1 overflow-y-auto" style={{ color: "#1a1a2e" }}>
          <p className="text-[11px] font-bold uppercase tracking-widest mb-2" style={{ color: "#9D00FF" }}>
            Il caso studio
          </p>
          <p className="text-sm md:text-base font-semibold leading-snug mb-4" style={{ color: "#1a1a2e" }}>
            {c.description}
          </p>

          <p className="text-[11px] font-bold uppercase tracking-widest mb-2" style={{ color: "#9D00FF" }}>
            Risultati ottenuti
          </p>
          <ul className="flex flex-col gap-2.5 mb-5">
            {c.results.map((r, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm" style={{ color: "#3d3d5c" }}>
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "#9D00FF" }} />
                {r}
              </li>
            ))}
          </ul>

          <div className="mt-auto flex flex-col sm:flex-row gap-2.5 pt-2">
            {c.url && (
              <a
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-white transition-all hover:brightness-110 active:scale-[0.98]"
                style={{ background: "#1a1a2e", flex: 1 }}
              >
                Visita il sito <ExternalLink className="w-4 h-4 shrink-0" />
              </a>
            )}
            {c.pdf && (
              <a
                href={c.pdf}
                download
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-white transition-all hover:brightness-110 active:scale-[0.98]"
                style={{ background: "linear-gradient(90deg,#9D00FF,#FF007A)", flex: 1 }}
              >
                Scarica il case study <Download className="w-4 h-4 shrink-0" />
              </a>
            )}
            <button
              onClick={onClose}
              className="flex items-center justify-center px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all hover:bg-gray-50 active:scale-[0.98]"
              style={{ borderColor: "#d1d5db", color: "#374151" }}
            >
              Chiudi
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Photo card ─────────────────────────────────────────────────── */
function CaseCard({ c, onClick, featured = false }: { c: CaseStudy; onClick: () => void; featured?: boolean }) {
  return (
    <button
      className="group relative overflow-hidden rounded-2xl w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF007A] transition-shadow duration-300"
      style={{
        aspectRatio: featured ? "16/9" : "3/4",
        cursor: "pointer",
        boxShadow: "0 0 0 2px transparent",
      }}
      onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 0 0 2px #FF007A, 0 8px 32px rgba(255,0,122,0.22)"; }}
      onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 0 0 2px transparent"; }}
      onClick={onClick}
      data-testid={c.testId}
      aria-label={`Apri caso studio ${c.name}`}
    >
      <img
        src={c.photo}
        alt={c.photoAlt}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
        decoding="async"
      />
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{ background: "linear-gradient(to top, rgba(10,12,30,0.92) 45%, rgba(10,12,30,0.12) 100%)" }}
      />
      {/* SOLO PREVIEW badge */}
      <div className="absolute top-3 left-3">
        <span
          className="inline-block text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full text-white"
          style={{ background: "rgba(0,0,0,0.45)", backdropFilter: "blur(6px)", border: "1px solid rgba(255,255,255,0.18)" }}
        >
          SOLO PREVIEW
        </span>
      </div>
      {/* Bottom content */}
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <span
          className="inline-block text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full text-white mb-2"
          style={{ background: "rgba(255,255,255,0.16)", backdropFilter: "blur(6px)", border: "1px solid rgba(255,255,255,0.22)" }}
        >
          {c.tag}
        </span>
        <p className="text-white font-black text-xl md:text-2xl leading-tight drop-shadow-sm mb-3">{c.name}</p>
        {/* CTA — always visible */}
        <span
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white transition-all duration-300 group-hover:brightness-110 group-hover:scale-[1.03]"
          style={{ background: "linear-gradient(90deg,#FF007A,#FF5E00)" }}
        >
          Vedi Caso Studio →
        </span>
      </div>
    </button>
  );
}

/* ─── B2B mobile slider ─────────────────────────────────────────── */
function B2BMobileSlider({ onOpen }: { onOpen: (c: CaseStudy) => void }) {
  const [active, setActive] = useState(0);
  const total = B2B_CASES.length;
  const go = (i: number) => setActive((i + total) % total);
  const c = B2B_CASES[active];

  return (
    <>
      {/* Mobile: single card + arrows */}
      <div className="sm:hidden mb-12">
        <div className="relative">
          <CaseCard c={c} onClick={() => onOpen(c)} />
          <button
            onClick={() => go(active - 1)}
            aria-label="Precedente"
            className="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center shadow-lg transition-all active:scale-95"
            style={{ background: "rgba(0,0,0,0.55)", backdropFilter: "blur(4px)" }}
          >
            <ChevronLeft className="w-5 h-5 text-white" />
          </button>
          <button
            onClick={() => go(active + 1)}
            aria-label="Successivo"
            className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center shadow-lg transition-all active:scale-95"
            style={{ background: "rgba(0,0,0,0.55)", backdropFilter: "blur(4px)" }}
          >
            <ChevronRight className="w-5 h-5 text-white" />
          </button>
        </div>
        {/* Dots */}
        <div className="flex justify-center gap-2 mt-3">
          {B2B_CASES.map((_, i) => (
            <button
              key={i}
              onClick={() => go(i)}
              aria-label={`Vai a ${B2B_CASES[i].name}`}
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

      {/* Desktop: 3-col grid */}
      <div className="hidden sm:grid sm:grid-cols-3 gap-5 mb-12">
        {B2B_CASES.map(c => (
          <CaseCard key={c.id} c={c} onClick={() => onOpen(c)} />
        ))}
      </div>
    </>
  );
}

/* ─── Portfolio slideshow (live + in costruzione) ───────────────── */
const PORTFOLIO_SITES = [
  { name: "Ristorante Marrakech", img: "/preview-marrakech.png",       desc: "Brand experience & prenotazioni – Altopascio", wip: false, url: "https://ristorante-marrakech-altopascio.it/" },
  { name: "Turini Rental",        img: "/preview-turini-rental.png",   desc: "Servizio NCC premium in Toscana",               wip: true,  url: "https://turinirentaldriver-v3.artigianodigitale.tech/" },
  { name: "SalsaFactory",         img: "/preview-salsafactory.png",    desc: "Scuola di ballo – landing page & promozioni",   wip: true,  url: "https://salsafactory.artigianodigitale.tech/" },
  { name: "Balloon Express",      img: "/preview-balloon-express.png", desc: "Allestimenti palloncini – Pontedera",            wip: true,  url: "https://balloonexpress-pontedera.artigianodigitale.tech/" },
  { name: "Apinath",              img: "/preview-apinath.png",         desc: "E-commerce miele di Sardegna",                  wip: true,  url: "https://apinath-miele.artigianodigitale.tech/" },
  { name: "Pizzeria da Giammetta", img: "/preview-giammetta.png",      desc: "Pizza pugliese artigianale – Bientina",         wip: true,  url: "https://pizzeria-giammetta.artigianodigitale.tech/" },
];

function WipSites() {
  const [active, setActive] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const total = PORTFOLIO_SITES.length;

  const go = (i: number) => setActive((i + total) % total);

  useEffect(() => {
    timerRef.current = setInterval(() => setActive(a => (a + 1) % total), 3800);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [total]);

  const site = PORTFOLIO_SITES[active];

  return (
    <div className="mt-16 md:mt-20">
      <div className="text-center mb-8">
        <span
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-3"
          style={{ background: "rgba(157,0,255,0.10)", color: "#9D00FF" }}
        >
          <Hammer className="w-3.5 h-3.5" /> Portfolio web
        </span>
        <h3 className="text-2xl md:text-3xl font-bold text-foreground tracking-tight">
          Siti web realizzati & in lavorazione
        </h3>
        <p className="text-muted-foreground text-sm mt-2 max-w-md mx-auto">
          Progetti realizzati da CORAJE - online e in arrivo.
        </p>
      </div>

      <div className="relative max-w-3xl mx-auto">
        <div
          className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-md"
          style={{ boxShadow: "0 4px 32px rgba(157,0,255,0.10)" }}
        >
          <div className="relative overflow-hidden" style={{ aspectRatio: "16/7" }}>
            <picture>
              <source srcSet={site.img.replace(/\.png$/, '.webp')} type="image/webp" />
              <img
                key={site.img}
                src={site.img}
                alt={`Preview sito ${site.name} – realizzato da CORAJE Digital Marketing`}
                className="w-full h-full object-cover object-top"
                loading="lazy"
                decoding="async"
                width="1200"
                height="525"
              />
            </picture>
            <div className="absolute inset-x-0 bottom-0 h-16 pointer-events-none"
              style={{ background: "linear-gradient(to top, rgba(0,0,0,0.45), transparent)" }} />
            {/* Badge: In costruzione vs Online */}
            {site.wip ? (
              <span
                className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-white"
                style={{ background: "rgba(0,0,0,0.55)", backdropFilter: "blur(6px)" }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse inline-block" />
                In costruzione
              </span>
            ) : (
              <span
                className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-white"
                style={{ background: "rgba(0,120,60,0.70)", backdropFilter: "blur(6px)" }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-green-300 inline-block" />
                Online
              </span>
            )}
          </div>
          <div className="flex items-center justify-between px-5 py-4">
            <div>
              <p className="font-bold text-foreground text-base leading-tight">{site.name}</p>
              <p className="text-muted-foreground text-xs mt-0.5">{site.desc}</p>
              {site.url && (
                <a
                  href={site.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-semibold mt-1 transition-colors"
                  style={{ color: "#b855ff" }}
                >
                  {site.wip ? "Visita l'anteprima" : "Visita il sito"} <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
            <div className="flex items-center gap-1.5">
              {PORTFOLIO_SITES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => go(i)}
                  aria-label={`Vai a ${PORTFOLIO_SITES[i].name}`}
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

        <button
          onClick={() => go(active - 1)}
          aria-label="Progetto precedente"
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-5 md:-translate-x-6 w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center shadow-sm hover:border-[#9D00FF] transition-all"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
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

/* ─── Sub-section label ─────────────────────────────────────────── */
function SubLabel({ type, label }: { type: "b2b" | "b2c"; label: string }) {
  const isB2B = type === "b2b";
  return (
    <div className="flex items-center gap-3 mb-6">
      <span
        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full border shrink-0"
        style={isB2B
          ? { background: "rgba(157,0,255,0.08)", borderColor: "rgba(157,0,255,0.25)", color: "#9D00FF" }
          : { background: "rgba(245,158,11,0.08)", borderColor: "rgba(245,158,11,0.30)", color: "#B45309" }
        }
      >
        <span
          className="w-1.5 h-1.5 rounded-full"
          style={{ background: isB2B ? "#9D00FF" : "#F59E0B" }}
        />
        {type.toUpperCase()}
      </span>
      <p className="text-foreground font-semibold text-sm">{label}</p>
      <div className="flex-1 h-px bg-border" />
    </div>
  );
}

/* ─── Section ───────────────────────────────────────────────────── */
export function CaseStudies() {
  const [open, setOpen] = useState<CaseStudy | null>(null);

  useEffect(() => {
    const handler = (e: Event) => {
      const { id } = (e as CustomEvent<{ id: string }>).detail;
      const found = [...B2B_CASES, ...B2C_CASES].find(c => c.id === id);
      if (found) setOpen(found);
    };
    window.addEventListener('open-case-study', handler);
    return () => window.removeEventListener('open-case-study', handler);
  }, []);

  return (
    <>
      <section id="case-study" aria-label="Case study CORAJE – risultati concreti" className="py-16 md:py-24 bg-muted/20 scroll-mt-16 md:scroll-mt-20">
        <div className="container mx-auto px-4 max-w-5xl">

          {/* Header */}
          <div className="text-center mb-12">
            <p className="text-[#C2006A] font-semibold uppercase tracking-widest text-sm mb-3">Risultati concreti</p>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground tracking-tight mb-4" data-testid="cases-title">
              Case Study: Lead Generation e Digital Marketing
            </h2>
            <p className="text-muted-foreground font-light text-lg max-w-xl mx-auto">
              Strategie reali, clienti reali, risultati misurabili.
            </p>
          </div>

          {/* ── B2B ── */}
          <SubLabel type="b2b" label="Aziende & Startup" />
          <B2BMobileSlider onOpen={setOpen} />

          {/* ── Siti in costruzione ── */}
          <WipSites />

          {/* CTA anteprima */}
          <div className="flex justify-center mt-8">
            <button
              onClick={() => scrollToSection('contact')}
              className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-bold text-sm transition-all duration-300 hover:scale-105"
              style={{ background: 'linear-gradient(135deg,#FF007A 0%,#9D00FF 100%)', color: '#fff', boxShadow: '0 4px 24px rgba(255,0,122,0.30)' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 36px rgba(255,0,122,0.55)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 24px rgba(255,0,122,0.30)'; }}
            >
              Richiedi ora l&apos;anteprima gratuita del tuo sito web
              <svg viewBox="0 0 16 16" className="w-4 h-4" fill="none" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>

        </div>
      </section>

      {/* Modal – portal to document.body avoids fixed-position clipping by ancestor CSS */}
      {open && createPortal(<CaseModal c={open} onClose={() => setOpen(null)} />, document.body)}
    </>
  );
}
