import { useState, useEffect, useRef } from "react";
import { X, ExternalLink, CheckCircle2, ChevronLeft, ChevronRight, Hammer, Download } from "lucide-react";

/* ─── Types ─────────────────────────────────────────────────────── */
interface CaseStudy {
  id: string;
  name: string;
  tag: string;
  photo: string;
  photoAlt: string;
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
    photo: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=900&q=80",
    photoAlt: "Strategia lead generation B2B per multinazionale software – CORAJE",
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
    photo: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=900&q=80",
    photoAlt: "Marketing automation e lead nurturing nel settore cybersecurity – CORAJE",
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
    id: "altrefiamme",
    name: "Altrefiamme – Biomassa Digitale",
    tag: "BLOCKCHAIN · GREEN TECH · STARTUP",
    photo: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=900&q=80",
    photoAlt: "Filiera biomassa legnosa digitalizzata con Blockchain – Altrefiamme case study CORAJE",
    description:
      "Da Marketing Strategist in Altrefiamme: posizionamento e racconto di un progetto di Digital Transformation per la filiera della biomassa legnosa — tracciabilità Blockchain, IoT e Web3 per un settore più sostenibile e trasparente.",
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
    /* lock body scroll without shifting layout */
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
      className="fixed inset-0 z-50 overflow-y-auto"
      style={{ background: "rgba(0,0,0,0.70)", backdropFilter: "blur(6px)" }}
      role="dialog"
      aria-modal="true"
      aria-label={`Caso studio ${c.name}`}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      {/* centering wrapper — click-through on the backdrop */}
      <div className="flex min-h-full items-start md:items-center justify-center p-4 py-8">
        <div
          className="relative w-full max-w-3xl rounded-2xl overflow-hidden flex flex-col md:flex-row"
          style={{ background: "#fff", boxShadow: "0 24px 80px rgba(0,0,0,0.45)" }}
          onClick={e => e.stopPropagation()}
        >
          {/* ── Close btn (always on top) ── */}
          <button
            onClick={onClose}
            aria-label="Chiudi"
            className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-all hover:scale-110"
            style={{ background: "rgba(0,0,0,0.50)", backdropFilter: "blur(4px)" }}
          >
            <X className="w-4 h-4 text-white" />
          </button>

          {/* ── Photo panel ── */}
          <div className="relative md:w-5/12 shrink-0" style={{ minHeight: 220 }}>
            <img src={c.photo} alt={c.photoAlt} className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(10,12,30,0.90) 35%, rgba(10,12,30,0.15) 100%)" }} />
            <div className="absolute bottom-5 left-4 right-4">
              <span
                className="inline-block text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full text-white mb-2"
                style={{ background: "rgba(255,255,255,0.18)", backdropFilter: "blur(6px)", border: "1px solid rgba(255,255,255,0.25)" }}
              >
                {c.tag}
              </span>
              <p className="text-white font-black text-xl md:text-2xl leading-tight">{c.name}</p>
            </div>
          </div>

          {/* ── Content panel ── */}
          <div className="flex flex-col p-6 md:p-8 flex-1" style={{ color: "#1a1a2e" }}>
            <p className="text-[11px] font-bold uppercase tracking-widest mb-2" style={{ color: "#9D00FF" }}>
              Il caso studio
            </p>
            <p className="text-base md:text-lg font-semibold leading-snug mb-5" style={{ color: "#1a1a2e" }}>
              {c.description}
            </p>

            <p className="text-[11px] font-bold uppercase tracking-widest mb-2" style={{ color: "#9D00FF" }}>
              Risultati ottenuti
            </p>
            <ul className="flex flex-col gap-3 mb-6">
              {c.results.map((r, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm" style={{ color: "#3d3d5c" }}>
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "#9D00FF" }} />
                  {r}
                </li>
              ))}
            </ul>

            <div className="mt-auto flex flex-col sm:flex-row gap-3">
              {c.url && (
                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-white transition-all hover:brightness-110 active:scale-[0.98]"
                  style={{ background: "#1a1a2e", flex: 1 }}
                >
                  Visita il sito <ExternalLink className="w-4 h-4 shrink-0" />
                </a>
              )}
              {c.pdf && (
                <a
                  href={c.pdf}
                  download
                  className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-white transition-all hover:brightness-110 active:scale-[0.98]"
                  style={{ background: "linear-gradient(90deg,#9D00FF,#FF007A)", flex: 1 }}
                >
                  Scarica il case study <Download className="w-4 h-4 shrink-0" />
                </a>
              )}
              <button
                onClick={onClose}
                className="flex items-center justify-center px-5 py-3 rounded-xl text-sm font-semibold border transition-all hover:bg-gray-50 active:scale-[0.98]"
                style={{ borderColor: "#d1d5db", color: "#374151" }}
              >
                Chiudi
              </button>
            </div>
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

/* ─── Portfolio slideshow (live + in costruzione) ───────────────── */
const PORTFOLIO_SITES = [
  { name: "Ristorante Marrakech", img: "/preview-marrakech.png",       desc: "Brand experience & prenotazioni – Altopascio", wip: false, url: "https://ristorante-marrakech-altopascio.it/" },
  { name: "Turini Rental",        img: "/preview-turini-rental.png",   desc: "Servizio NCC premium in Toscana",               wip: true  },
  { name: "SalsaFactory",         img: "/preview-salsafactory.png",    desc: "Scuola di ballo – landing page & promozioni",   wip: true  },
  { name: "Balloon Express",      img: "/preview-balloon-express.png", desc: "Allestimenti palloncini – Pontedera",            wip: true  },
  { name: "Apinath",              img: "/preview-apinath.png",         desc: "E-commerce miele di Sardegna",                  wip: true  },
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
          Progetti realizzati da CORAJE — online e in arrivo.
        </p>
      </div>

      <div className="relative max-w-3xl mx-auto">
        <div
          className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-md"
          style={{ boxShadow: "0 4px 32px rgba(157,0,255,0.10)" }}
        >
          <div className="relative overflow-hidden" style={{ aspectRatio: "16/7" }}>
            <img
              key={site.img}
              src={site.img}
              alt={`Preview sito ${site.name} – realizzato da CORAJE Digital Marketing`}
              className="w-full h-full object-cover object-top"
              loading="lazy"
              decoding="async"
            />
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
              {!site.wip && site.url && (
                <a
                  href={site.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-semibold mt-1 transition-colors"
                  style={{ color: "#9D00FF" }}
                >
                  Visita il sito <ExternalLink className="w-3 h-3" />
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

  return (
    <section id="case-study" aria-label="Case study CORAJE – risultati concreti" className="py-16 md:py-24 bg-muted/20">
      <div className="container mx-auto px-4 max-w-5xl">

        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-[#C2006A] font-semibold uppercase tracking-widest text-sm mb-3">Risultati concreti</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground tracking-tight mb-4" data-testid="cases-title">
            Case Study: Lead Generation e Digital Marketing B2B
          </h2>
          <p className="text-muted-foreground font-light text-lg max-w-xl mx-auto">
            Strategie reali, clienti reali, risultati misurabili.
          </p>
        </div>

        {/* ── B2B ── */}
        <SubLabel type="b2b" label="Aziende & startup" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-12">
          {B2B_CASES.map(c => (
            <CaseCard key={c.id} c={c} onClick={() => setOpen(c)} />
          ))}
        </div>

        {/* Attribution */}
        <p className="text-center text-xs text-muted-foreground mt-8">
          In collaborazione con il team di tecnici e sviluppatori di{" "}
          <a
            href="https://artigianodigitale.tech/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-foreground transition-colors"
          >
            artigianodigitale.tech
          </a>
        </p>

        {/* ── Siti in costruzione ── */}
        <WipSites />

      </div>

      {/* Modal */}
      {open && <CaseModal c={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
