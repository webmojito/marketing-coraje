import { ArrowRight } from "lucide-react";

const cases = [
  {
    id: 1,
    tag: "Lead Generation B2B",
    client: "Azienda · Settore",
    title: "Titolo del case study",
    challenge: "Descrivi la sfida del cliente: qual era il problema, il contesto, il punto di partenza.",
    solution: "Cosa hai fatto: strategia, canali, strumenti utilizzati per risolvere il problema.",
    results: [
      { value: "+XX%", label: "Lead qualificati" },
      { value: "−XX%", label: "Costo per lead" },
      { value: "X mesi", label: "Per vedere i risultati" },
    ],
    color: "from-[#FF007A] to-[#9D00FF]",
  },
  {
    id: 2,
    tag: "Marketing Automation",
    client: "Azienda · Settore",
    title: "Titolo del case study",
    challenge: "Descrivi la sfida del cliente: qual era il problema, il contesto, il punto di partenza.",
    solution: "Cosa hai fatto: strategia, canali, strumenti utilizzati per risolvere il problema.",
    results: [
      { value: "+XX%", label: "Conversioni CRM" },
      { value: "×X", label: "Pipeline attiva" },
      { value: "X settimane", label: "Di setup" },
    ],
    color: "from-[#FF5E00] to-[#FF007A]",
  },
  {
    id: 3,
    tag: "S-Marketing",
    client: "Azienda · Settore",
    title: "Titolo del case study",
    challenge: "Descrivi la sfida del cliente: qual era il problema, il contesto, il punto di partenza.",
    solution: "Cosa hai fatto: strategia, canali, strumenti utilizzati per risolvere il problema.",
    results: [
      { value: "+XX%", label: "Allineamento sales" },
      { value: "−XX%", label: "Lead non qualificati" },
      { value: "XX", label: "KPI condivisi" },
    ],
    color: "from-[#9D00FF] to-[#FF5E00]",
  },
];

export function CaseStudies() {
  return (
    <section id="case-study" aria-label="Case study CORAJE – risultati concreti per aziende B2B" className="py-16 md:py-24 bg-muted/20">
      <div className="container mx-auto px-4 max-w-6xl">

        <div className="text-center mb-4">
          <p className="text-[#9D00FF] font-semibold uppercase tracking-widest text-sm mb-3">Risultati concreti</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground tracking-tight mb-4" data-testid="cases-title">
            Case Study: Acquisizione Clienti B2B e B2C
          </h2>
          <p className="text-muted-foreground font-light text-lg max-w-xl mx-auto">
            Numeri reali, strategie concrete, aziende che hanno avuto il coraggio di cambiare.
          </p>
        </div>

        <div className="flex justify-center mb-12">
          <span className="inline-flex items-center gap-2 text-xs font-medium text-amber-600 bg-amber-50 border border-amber-200 rounded-full px-4 py-1.5 dark:bg-amber-950/30 dark:border-amber-800 dark:text-amber-400">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
            Sezione in completamento - i case study reali arriveranno presto
          </span>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {cases.map((c) => (
            <div
              key={c.id}
              className="relative bg-card border border-border rounded-3xl overflow-hidden flex flex-col"
              data-testid={`case-card-${c.id}`}
            >
              {/* Top gradient bar */}
              <div className={`h-1.5 w-full bg-gradient-to-r ${c.color}`} />

              <div className="p-7 flex flex-col gap-5 flex-1">
                <div>
                  <span className="inline-block text-xs font-semibold text-primary bg-primary/10 rounded-full px-3 py-1 mb-2">
                    {c.tag}
                  </span>
                  <p className="text-muted-foreground text-xs">{c.client}</p>
                </div>

                <h3 className="text-foreground font-bold text-lg leading-snug">{c.title}</h3>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">La sfida</p>
                  <p className="text-muted-foreground text-sm font-light leading-relaxed line-clamp-3 italic">
                    {c.challenge}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">La soluzione</p>
                  <p className="text-muted-foreground text-sm font-light leading-relaxed line-clamp-3 italic">
                    {c.solution}
                  </p>
                </div>

                <div className="mt-auto pt-5 border-t border-border">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">Risultati</p>
                  <div className="grid grid-cols-3 gap-2">
                    {c.results.map((r, i) => (
                      <div key={i} className="text-center">
                        <p className={`text-lg font-black bg-gradient-to-r ${c.color} bg-clip-text text-transparent`}>{r.value}</p>
                        <p className="text-muted-foreground text-[10px] leading-tight mt-0.5">{r.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Placeholder overlay */}
              <div className="absolute inset-0 bg-background/40 backdrop-blur-[2px] flex items-center justify-center rounded-3xl">
                <span className="text-xs font-semibold text-muted-foreground bg-card border border-border rounded-full px-4 py-1.5 shadow-sm">
                  Da completare
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-10">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-gradient-brand text-white font-semibold px-6 py-3 rounded-full hover:opacity-90 transition-opacity shadow-md text-sm"
          >
            Vuoi diventare un case study?
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
}
