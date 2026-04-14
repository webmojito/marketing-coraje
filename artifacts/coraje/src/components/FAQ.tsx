import { useState } from "react";
import { ChevronDown } from "lucide-react";

type FaqType = "b2b" | "b2c" | "all";
type FaqFilter = "tutti" | "b2b" | "b2c";

const TYPE_STYLE: Record<FaqType, { label: string; bg: string; text: string; border: string }> = {
  b2b: { label: "B2B", bg: "bg-violet-50 dark:bg-violet-950/40", text: "text-violet-700 dark:text-violet-400", border: "border-violet-300 dark:border-violet-700" },
  b2c: { label: "B2C", bg: "bg-amber-50 dark:bg-amber-950/40", text: "text-amber-700 dark:text-amber-400", border: "border-amber-300 dark:border-amber-700" },
  all: { label: "B2B · B2C", bg: "bg-gray-100 dark:bg-gray-800/60", text: "text-gray-600 dark:text-gray-400", border: "border-gray-300 dark:border-gray-600" },
};

const FILTER_TABS: { key: FaqFilter; label: string }[] = [
  { key: "tutti", label: "Tutti" },
  { key: "b2b",   label: "B2B – Aziende" },
  { key: "b2c",   label: "B2C – Attività locali" },
];

const FAQS: { q: string; a: string; type: FaqType }[] = [
  {
    type: "b2b",
    q: "Quando un'azienda ha bisogno di una strategia di lead generation?",
    a: "Quando il marketing genera attività ma non opportunità concrete. Se investi in campagne, contenuti o advertising senza riuscire a trasformare l'interesse in lead qualificati, probabilmente non ti manca effort: ti manca un sistema strutturato di lead generation.",
  },
  {
    type: "b2b",
    q: "Cosa fa una consulente di digital marketing B2B?",
    a: "Una consulente di digital marketing B2B aiuta le aziende a progettare e ottimizzare strategie digitali orientate alla crescita, integrando attività come lead generation, advertising, funnel, CRM, marketing automation e supporto al processo commerciale.",
  },
  {
    type: "b2c",
    q: "È davvero gratuita la preview del sito web per attività locali?",
    a: "Sì, assolutamente. Realizziamo la bozza personalizzata senza alcun costo anticipato e senza alcun impegno da parte tua. Vogliamo che tu sia convinto del valore prima di spendere.",
  },
  {
    type: "b2c",
    q: "Dopo quanto tempo ricevo la preview?",
    a: "Solitamente entro 24–48 ore lavorative dal primo contatto. Siamo molto veloci perché sappiamo che il tempo è denaro per la tua attività.",
  },
  {
    type: "b2c",
    q: "Cosa succede se la preview non mi piace?",
    a: "Niente. Ci dici cosa non va e possiamo provare a modificarla, oppure semplicemente decidiamo di non procedere. Non ci sarà alcun costo per te.",
  },
  {
    type: "all",
    q: "Come capire se il mio marketing sta performando davvero?",
    a: "Il marketing performa quando contribuisce concretamente alla crescita del business, non solo quando genera traffico o engagement. Se non sai da dove arrivano i lead, quanto ti costano o perché convertono (o non convertono), hai un problema di misurazione o di strategia.",
  },
  {
    type: "b2b",
    q: "Quanto tempo serve per vedere risultati da una strategia di lead generation?",
    a: "Dipende dal punto di partenza, dal mercato e dalla complessità del processo commerciale. In genere, una strategia ben costruita inizia a produrre insight e primi segnali concreti nei primi 30–90 giorni, ma la vera crescita arriva con ottimizzazione e continuità.",
  },
  {
    type: "all",
    q: "Qual è la differenza tra fare advertising e avere una strategia di digital marketing?",
    a: "L'advertising è uno strumento. La strategia è il sistema che decide come, dove e perché usarlo. Fare campagne senza strategia significa investire budget senza una direzione chiara. Una strategia di digital marketing coordina canali, messaggi, funnel e obiettivi per generare risultati sostenibili.",
  },
  {
    type: "all",
    q: "Lavori solo con aziende B2B?",
    a: "CORAJE nasce con un focus particolare sul B2B e su contesti in cui il processo di vendita è complesso, consulenziale o ad alto valore. È qui che strategia, lead generation e marketing strutturato fanno davvero la differenza. Aiuto però anche le piccole attività locali ad avere una presenza digitale professionale — con preview gratuita e senza impegno — per farsi trovare da nuovi clienti.",
  },
  {
    type: "all",
    q: "Come capire se CORAJE è il partner giusto per la mia azienda o attività?",
    a: "Con una chiamata strategica. Analizziamo insieme il tuo attuale processo di acquisizione clienti, gli obiettivi di crescita e le criticità del tuo marketing. Se c'è fit, costruiamo insieme un percorso. Se non c'è, te lo diremo con trasparenza.",
  },
];

function TypeBadge({ type }: { type: FaqType }) {
  const s = TYPE_STYLE[type];
  return (
    <span className={`inline-flex items-center shrink-0 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${s.bg} ${s.text} ${s.border}`}>
      {s.label}
    </span>
  );
}

function FaqItem({ q, a, type, index }: { q: string; a: string; type: FaqType; index: number }) {
  const [open, setOpen] = useState(false);
  const id = `faq-${index}`;

  return (
    <div
      className="border rounded-2xl overflow-hidden transition-all duration-300"
      style={{
        borderColor: open ? 'rgba(255,0,122,0.35)' : 'rgba(255,255,255,0.08)',
        background: open ? 'rgba(255,0,122,0.04)' : 'rgba(255,255,255,0.02)',
      }}
    >
      <button
        id={`${id}-btn`}
        aria-expanded={open}
        aria-controls={`${id}-panel`}
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-start justify-between gap-4 px-5 py-5 text-left group"
      >
        <div className="flex items-start gap-2.5 flex-1 min-w-0">
          <TypeBadge type={type} />
          <h3 className="text-sm md:text-base font-semibold text-foreground leading-snug group-hover:text-white transition-colors">
            {q}
          </h3>
        </div>
        <span
          className="shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 mt-0.5"
          style={{
            background: open ? '#FF007A' : 'rgba(255,255,255,0.08)',
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
          }}
        >
          <ChevronDown className="w-3.5 h-3.5 text-white" />
        </span>
      </button>

      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-btn`}
        style={{
          maxHeight: open ? '500px' : '0',
          overflow: 'hidden',
          transition: 'max-height 0.35s cubic-bezier(0.4,0,0.2,1)',
        }}
      >
        <p className="px-5 pb-5 text-sm md:text-base text-muted-foreground leading-relaxed">
          {a}
        </p>
      </div>
    </div>
  );
}

export function FAQ() {
  const [filter, setFilter] = useState<FaqFilter>("tutti");

  const visible = FAQS.filter(({ type }) => {
    if (filter === "tutti") return true;
    return type === filter || type === "all";
  });

  return (
    <section
      id="faq"
      aria-label="Domande frequenti sul Digital Marketing B2B, B2C e la Lead Generation"
      className="py-14 md:py-24 bg-background"
    >
      <div className="container mx-auto px-4 max-w-3xl">

        <p className="text-xs font-bold uppercase tracking-widest text-center mb-4" style={{ color: '#C2006A' }}>
          FAQ
        </p>
        <h2 className="text-2xl md:text-4xl font-bold text-center text-foreground mb-3 leading-tight">
          Domande Frequenti
        </h2>
        <p className="text-center text-muted-foreground text-sm md:text-base mb-8 max-w-xl mx-auto">
          Risposte chiare per aziende che vogliono crescere e attività locali che vogliono farsi trovare online.
        </p>

        {/* Filter tabs */}
        <div className="flex items-center justify-center gap-2 mb-10 flex-wrap">
          {FILTER_TABS.map(({ key, label }) => {
            const isActive = filter === key;
            return (
              <button
                key={key}
                onClick={() => setFilter(key)}
                className="inline-flex items-center text-xs font-semibold px-4 py-2 rounded-full border transition-all duration-200"
                style={isActive ? {
                  background: '#FF007A',
                  color: '#fff',
                  borderColor: '#FF007A',
                  boxShadow: '0 2px 12px rgba(255,0,122,0.28)',
                } : {
                  background: 'rgba(255,255,255,0.04)',
                  color: 'rgba(255,255,255,0.55)',
                  borderColor: 'rgba(255,255,255,0.12)',
                }}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="space-y-3" itemScope itemType="https://schema.org/FAQPage">
          {visible.map(({ q, a, type }, i) => {
            const globalIdx = FAQS.findIndex(f => f.q === q);
            return (
              <div key={globalIdx} itemScope itemProp="mainEntity" itemType="https://schema.org/Question">
                <meta itemProp="name" content={q} />
                <div itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                  <meta itemProp="text" content={a} />
                </div>
                <FaqItem q={q} a={a} type={type} index={globalIdx} />
              </div>
            );
          })}
        </div>

        {visible.length === 0 && (
          <p className="text-center text-muted-foreground text-sm py-8">Nessuna domanda in questa categoria.</p>
        )}

        <p className="text-center text-muted-foreground text-sm mt-10">
          Hai un'altra domanda?{' '}
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="font-semibold underline underline-offset-2 transition-colors hover:text-white"
            style={{ color: '#FF007A' }}
          >
            Scrivimi direttamente →
          </button>
        </p>

      </div>
    </section>
  );
}
