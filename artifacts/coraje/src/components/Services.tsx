import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

const b2bServices = [
  {
    id: "lead-gen",
    num: "01",
    title: "Lead Generation",
    tagline: "Per aziende che non aspettano i clienti: li attraggono.",
    description: "Strategie di lead generation per generare opportunità reali, in target e pronte per essere lavorate dal team commerciale.",
    items: ["Definizione target & ottimizzazione funnel", "Qualificazione MQL/SQL e performance", "Demand Generation, nurturing & webinar", "Social selling LinkedIn e lead scoring"],
    color: "from-[#FF007A] to-[#9D00FF]",
    glow: "rgba(255,0,122,0.15)",
    span: "lg:col-span-2",
  },
  {
    id: "s-marketing",
    num: "02",
    title: "S-Marketing",
    tagline: "Marketing e vendite, finalmente dalla stessa parte.",
    description: "Allineamento marketing e sales per eliminare dispersioni e lead inutili.",
    items: ["Allineamento obiettivi marketing & sales", "Funnel condiviso e processi di handover", "KPI comuni e misurazione performance"],
    color: "from-[#9D00FF] to-[#FF5E00]",
    glow: "rgba(157,0,255,0.15)",
    span: "lg:col-span-1",
  },
  {
    id: "automation",
    num: "03",
    title: "Marketing Automation",
    tagline: "Trasforma il tuo CRM in un motore di crescita.",
    description: "Sistemi di automazione per tracciare, nutrire e convertire i contatti in modo intelligente.",
    items: ["Setup e ottimizzazione CRM", "Workflow automatizzati e lead nurturing", "Segmentazione avanzata e analisi dati"],
    color: "from-[#FF5E00] to-[#FF007A]",
    glow: "rgba(255,94,0,0.15)",
    span: "lg:col-span-1",
  },
  {
    id: "advertising",
    num: "04",
    title: "Performance Marketing",
    tagline: "Investimenti pubblicitari che generano risultati.",
    description: "Campagne advertising orientate alla lead generation e al ROI misurabile.",
    items: ["Strategia advertising: Meta, Google, LinkedIn", "Gestione campagne e targeting avanzato", "Ottimizzazione CPC, CPL, ROI e reporting"],
    color: "from-[#FF007A] to-[#FF5E00]",
    glow: "rgba(255,0,122,0.15)",
    span: "lg:col-span-1",
  },
  {
    id: "outbound",
    num: "05",
    title: "Outbound & Cold Calls",
    tagline: "Per chi ha il coraggio di andare a prendere i clienti.",
    description: "Strategie outbound efficaci: dalla lista excel alla presa di un appuntamento.",
    items: ["Target e liste qualificate", "Script e framework multicanale", "Follow-up e supporto alla conversione"],
    color: "from-[#9D00FF] to-[#FF007A]",
    glow: "rgba(157,0,255,0.15)",
    span: "lg:col-span-1",
  },
  {
    id: "web",
    num: "06",
    title: "Siti Web & Landing Page",
    tagline: "Non solo belli: progettati per convertire.",
    description: "Siti e landing page che trasformano il traffico in contatti e opportunità commerciali.",
    items: ["UX/UI orientata alla conversione", "Copywriting strategico e CRO", "Integrazione CRM e strumenti marketing"],
    color: "from-[#FF5E00] to-[#9D00FF]",
    glow: "rgba(255,94,0,0.15)",
    span: "lg:col-span-1",
  },
];

export function Services() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section id="services" aria-label="Servizi di Digital Marketing B2B offerti da CORAJE" className="py-16 md:py-28 mesh-bg relative overflow-hidden">

      {/* Ambient blobs */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-[#FF007A]/8 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-[#9D00FF]/8 blur-[140px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 max-w-6xl relative z-10">

        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <p className="text-[#FF007A] font-semibold uppercase tracking-widest text-sm mb-3">Cosa faccio</p>
          <h2 className="text-white text-4xl md:text-6xl font-bold tracking-tight mb-4" data-testid="services-title">
            I Servizi
          </h2>
          <p className="text-white/40 text-lg max-w-xl mx-auto font-light">
            Per aziende che hanno il coraggio nel DNA.
          </p>
        </div>

        {/* Bento grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {b2bServices.map((service) => (
            <div
              key={service.id}
              className={`glass-card glow-border rounded-2xl p-6 md:p-7 flex flex-col group cursor-pointer ${service.span}`}
              data-testid={`service-card-${service.id}`}
              onMouseEnter={() => setHovered(service.id)}
              onMouseLeave={() => setHovered(null)}
              style={hovered === service.id ? { boxShadow: `0 0 0 1px rgba(255,0,122,0.3), 0 24px 60px ${service.glow}, 0 0 80px ${service.glow}` } : {}}
            >
              {/* Top row: number + arrow */}
              <div className="flex items-start justify-between mb-5">
                <span
                  className={`text-5xl font-black bg-gradient-to-br ${service.color} bg-clip-text text-transparent leading-none select-none`}
                  style={{ opacity: 0.6 }}
                >
                  {service.num}
                </span>
                <a
                  href="#contact"
                  className={`w-9 h-9 rounded-full flex items-center justify-center border border-white/10 text-white/40 group-hover:border-[#FF007A]/60 group-hover:text-[#FF007A] group-hover:bg-[#FF007A]/10 transition-all duration-300 shrink-0`}
                  onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
                  aria-label="Contattami per questo servizio"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>

              {/* Title */}
              <h3 className="text-white font-bold text-xl mb-1.5 leading-snug group-hover:text-[#FF007A] transition-colors duration-300">
                {service.title}
              </h3>

              {/* Tagline */}
              <p className={`text-sm font-medium italic mb-4 bg-gradient-to-r ${service.color} bg-clip-text text-transparent`}>
                {service.tagline}
              </p>

              {/* Description */}
              <p className="text-white/40 text-sm font-light leading-relaxed mb-5">
                {service.description}
              </p>

              {/* Divider */}
              <div className={`h-px w-full bg-gradient-to-r ${service.color} mb-5 opacity-20`} />

              {/* Items */}
              <ul className="space-y-2.5 mt-auto">
                {service.items.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-white/55">
                    <span className={`mt-0.5 w-1.5 h-1.5 rounded-full bg-gradient-to-br ${service.color} shrink-0 flex-none`} style={{ marginTop: '6px' }} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* B2C coming soon strip */}
        <div className="mt-6 glass-card rounded-2xl px-7 py-5 flex items-center justify-between gap-4 flex-wrap">
          <div>
            <span className="text-white/30 text-xs uppercase tracking-widest font-semibold">Prossimamente</span>
            <p className="text-white/60 font-medium mt-0.5">Servizi B2C per attività locali — in arrivo</p>
          </div>
          <span className="inline-flex items-center gap-2 text-xs font-medium text-amber-400 bg-amber-400/10 border border-amber-400/20 rounded-full px-4 py-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            Coming Soon
          </span>
        </div>

      </div>
    </section>
  );
}
