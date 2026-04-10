
export function Story() {
  return (
    <section id="story" className="py-24 bg-background">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-foreground tracking-tight" data-testid="story-title">
              Perché <span className="gradient-text">CoraJE?</span>
            </h2>
            <div className="space-y-6 text-lg text-muted-foreground font-light leading-relaxed">
              <p>
                CoraJE non è solo un nome. È una dichiarazione d'intenti. In spagnolo "coraje" significa coraggio, un concetto che ho assorbito vivendo in Spagna e che è diventato il centro della mia visione.
              </p>
              <p>
                Ma c'è di più: è la fusione di <strong className="text-foreground font-semibold">CORA</strong> (da Corazon, cuore) e <strong className="text-foreground font-semibold">JE</strong> (le mie iniziali, Jessica). Significa che ogni strategia che costruisco nasce dalla passione e dall'identità.
              </p>
              <p className="pl-6 border-l-4 border-primary text-foreground font-medium italic">
                "Se cerchi solo visibilità, non siamo la scelta giusta."
              </p>
              <p>
                Come consulente freelance specializzata in B2B marketing e lead generation, ho un approccio pragmatico: nessun fronzolo, solo tattiche che generano veri risultati commerciali. La crescita richiede il coraggio di andare a cercare i lead, di investire in strategie solide e di sfidare lo status quo.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square bg-gradient-to-tr from-muted to-muted/50 rounded-3xl overflow-hidden border border-border shadow-xl flex items-center justify-center p-12">
               <div className="w-full h-full bg-[#2d3748] rounded-2xl p-8 relative overflow-hidden flex flex-col justify-end">
                 <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-brand opacity-20 blur-[60px] rounded-full translate-x-1/3 -translate-y-1/3" />
                 <h3 className="text-white text-2xl font-bold mb-2">Jessica</h3>
                 <p className="text-gray-400">B2B Marketing & Lead Generation Specialist</p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
