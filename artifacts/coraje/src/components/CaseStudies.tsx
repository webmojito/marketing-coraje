import { ArrowRight, CheckCircle2 } from "lucide-react";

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

/* ─── Marrakech real case study ─────────────────────────────────── */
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

/* ─── Software House real B2B case study ────────────────────────── */
const softwareHouse = {
  type: "b2b" as const,
  sector: "Software ERP · Multinazionale",
  client: "Software House Multinazionale",
  subtitle: "Lead Generation B2B tramite LinkedIn Ads per generare pipeline qualificata e opportunità commerciali concrete",
  gradient: "from-[#9D00FF] to-[#FF007A]",
  barColor: "from-[#9D00FF] to-[#FF007A]",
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
};

/* ─── Placeholder cards ─────────────────────────────────────────── */
const placeholders = [
  {
    id: 3,
    type: "b2b" as const,
    sector: "Settore · Servizi",
    client: "Prossimo Case Study",
    title: "Pipeline commerciale riattivata con Marketing Automation",
    gradient: "from-[#FF5E00] to-[#9D00FF]",
    barColor: "from-[#FF5E00] to-[#9D00FF]",
    results: [
      { value: "+XX%", label: "Conversioni CRM" },
      { value: "×X", label: "Pipeline attiva" },
      { value: "X sett.", label: "Di setup" },
    ],
  },
];

/* ─── Tag component ─────────────────────────────────────────────── */
function TypeTag({ type, sector }: { type: "b2c" | "b2b"; sector: string }) {
  const s = TAG_STYLES[type];
  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span
        className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border ${s.bg} ${s.border} ${s.text}`}
      >
        <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
        {s.label}
      </span>
      <span className="text-muted-foreground text-xs">{sector}</span>
    </div>
  );
}

/* ─── Featured B2C card (Marrakech) ─────────────────────────────── */
function FeaturedCard() {
  const c = marrakech;
  return (
    <div
      className="relative bg-card border border-border rounded-3xl overflow-hidden"
      data-testid="case-card-1"
      style={{
        boxShadow: "0 4px 32px rgba(245,158,11,0.10), 0 1px 6px rgba(0,0,0,0.06)",
      }}
    >
      {/* Gradient top bar */}
      <div className={`h-1.5 w-full bg-gradient-to-r ${c.barColor}`} />

      <div className="p-6 md:p-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
          <div className="flex flex-col gap-3">
            <TypeTag type={c.type} sector={c.sector} />
            <h3 className="text-2xl md:text-3xl font-black text-foreground leading-tight">
              {c.client}
            </h3>
            <p className="text-muted-foreground text-sm md:text-base leading-relaxed max-w-xl">
              {c.subtitle}
            </p>
          </div>
          {/* Decorative icon */}
          <div
            className="shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center text-3xl md:text-4xl select-none"
            style={{ background: "linear-gradient(135deg, rgba(245,158,11,0.15), rgba(255,94,0,0.12))" }}
            aria-hidden="true"
          >
            🕌
          </div>
        </div>

        {/* Two-column body on md+ */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {/* Left: Obiettivo + Intervento */}
          <div className="flex flex-col gap-5">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground mb-2">
                Obiettivo
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed italic">
                {c.objective}
              </p>
            </div>

            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground mb-3">
                Intervento
              </p>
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

          {/* Right: Risultati */}
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground mb-3">
              Risultati ottenuti
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {c.results.map((r, i) => (
                <div
                  key={i}
                  className="flex items-start gap-2.5 bg-muted/40 rounded-2xl p-3.5 border border-border"
                >
                  <CheckCircle2
                    className="shrink-0 mt-0.5 w-4 h-4"
                    style={{ color: "#F59E0B" }}
                  />
                  <p className="text-sm text-foreground font-medium leading-snug">{r}</p>
                </div>
              ))}
            </div>

            {/* Divider + CTA */}
            <div className="mt-6 pt-5 border-t border-border flex items-center justify-between gap-4 flex-wrap">
              <p className="text-xs text-muted-foreground">
                Vuoi un risultato simile per la tua attività?
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-full text-white transition-all hover:brightness-110 hover:scale-105"
                style={{
                  background: "linear-gradient(90deg,#F59E0B,#FF5E00)",
                  boxShadow: "0 0 16px rgba(245,158,11,0.30)",
                }}
              >
                Parliamone
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Software House B2B card ───────────────────────────────────── */
function SoftwareHouseCard() {
  const c = softwareHouse;
  return (
    <div
      className="relative bg-card border border-border rounded-3xl overflow-hidden flex flex-col"
      data-testid="case-card-2"
      style={{
        boxShadow: "0 4px 32px rgba(157,0,255,0.10), 0 1px 6px rgba(0,0,0,0.06)",
      }}
    >
      <div className={`h-1.5 w-full bg-gradient-to-r ${c.barColor}`} />

      <div className="p-6 md:p-7 flex flex-col gap-5 flex-1">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-2 flex-1">
            <TypeTag type={c.type} sector={c.sector} />
            <h3 className="text-xl font-black text-foreground leading-snug">
              {c.client}
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {c.subtitle}
            </p>
            {/* Budget badge */}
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
          </div>
          <div
            className="shrink-0 w-12 h-12 rounded-xl flex items-center justify-center text-2xl select-none"
            style={{ background: "linear-gradient(135deg,rgba(157,0,255,0.15),rgba(255,0,122,0.12))" }}
            aria-hidden="true"
          >
            💼
          </div>
        </div>

        {/* Obiettivo */}
        <div>
          <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground mb-1.5">
            Obiettivo
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed italic">
            {c.objective}
          </p>
        </div>

        {/* Intervento */}
        <div>
          <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground mb-2">
            Intervento
          </p>
          <ul className="flex flex-col gap-1.5">
            {c.interventions.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                <span
                  className="mt-0.5 shrink-0 w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-black text-white"
                  style={{ background: "linear-gradient(135deg,#9D00FF,#FF007A)" }}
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
          <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground mb-3">
            Risultati ottenuti
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            {c.metrics.map((m, i) => (
              <div
                key={i}
                className="rounded-2xl p-3 border border-border bg-muted/30 text-center"
              >
                <p
                  className={`text-xl font-black bg-gradient-to-r ${c.gradient} bg-clip-text text-transparent leading-tight`}
                >
                  {m.value}
                </p>
                <p className="text-muted-foreground text-[10px] leading-tight mt-0.5">
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Placeholder card ──────────────────────────────────────────── */
function PlaceholderCard({ c }: { c: (typeof placeholders)[number] }) {
  return (
    <div
      className="relative bg-card border border-border rounded-3xl overflow-hidden flex flex-col"
      data-testid={`case-card-${c.id}`}
    >
      <div className={`h-1.5 w-full bg-gradient-to-r ${c.barColor}`} />

      <div className="p-7 flex flex-col gap-5 flex-1">
        <div>
          <TypeTag type={c.type} sector={c.sector} />
          <p className="mt-2 text-xs text-muted-foreground">{c.client}</p>
        </div>

        <h3 className="text-foreground font-bold text-base leading-snug">{c.title}</h3>

        <div className="mt-auto pt-5 border-t border-border">
          <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground mb-3">
            Risultati stimati
          </p>
          <div className="grid grid-cols-3 gap-2">
            {c.results.map((r, i) => (
              <div key={i} className="text-center">
                <p
                  className={`text-lg font-black bg-gradient-to-r ${c.gradient} bg-clip-text text-transparent`}
                >
                  {r.value}
                </p>
                <p className="text-muted-foreground text-[10px] leading-tight mt-0.5">
                  {r.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Blur overlay */}
      <div className="absolute inset-0 bg-background/40 backdrop-blur-[2px] flex items-center justify-center rounded-3xl">
        <span className="text-xs font-semibold text-muted-foreground bg-card border border-border rounded-full px-4 py-1.5 shadow-sm">
          Prossimamente
        </span>
      </div>
    </div>
  );
}

/* ─── Section ───────────────────────────────────────────────────── */
export function CaseStudies() {
  return (
    <section
      id="case-study"
      aria-label="Case study CORAJE – risultati concreti"
      className="py-16 md:py-24 bg-muted/20"
    >
      <div className="container mx-auto px-4 max-w-6xl">

        <div className="text-center mb-12">
          <p className="text-[#9D00FF] font-semibold uppercase tracking-widest text-sm mb-3">
            Risultati concreti
          </p>
          <h2
            className="text-3xl md:text-5xl font-bold text-foreground tracking-tight mb-4"
            data-testid="cases-title"
          >
            Case Study
          </h2>
          <p className="text-muted-foreground font-light text-lg max-w-xl mx-auto">
            Strategie reali, clienti reali, risultati misurabili.
          </p>

          {/* Legend */}
          <div className="flex items-center justify-center gap-4 mt-6 flex-wrap">
            {(["b2c", "b2b"] as const).map((type) => {
              const s = TAG_STYLES[type];
              return (
                <span
                  key={type}
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full border ${s.bg} ${s.border} ${s.text}`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
                  {type === "b2c" ? "B2C – Consumatori finali" : "B2B – Aziende"}
                </span>
              );
            })}
          </div>
        </div>

        {/* Featured real case study */}
        <div className="mb-6">
          <FeaturedCard />
        </div>

        {/* Second row: real B2B + placeholder */}
        <div className="grid md:grid-cols-2 gap-6">
          <SoftwareHouseCard />
          {placeholders.map((c) => (
            <PlaceholderCard key={c.id} c={c} />
          ))}
        </div>

        <div className="flex justify-center mt-10">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-gradient-brand text-white font-semibold px-6 py-3 rounded-full hover:opacity-90 transition-opacity shadow-md text-sm"
          >
            Vuoi diventare il prossimo case study?
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
}
