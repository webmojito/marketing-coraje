
function pronounceCoraje() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance('coraje');
    utter.lang = 'es-ES';
    utter.rate = 0.85;
    window.speechSynthesis.speak(utter);
  }
}

export function Story() {
  return (
    <section id="story" aria-label="Chi è Jessica Roccia e perché CORAJE" className="py-16 md:py-28 bg-background overflow-hidden" itemScope itemType="https://schema.org/AboutPage">
      <div className="container mx-auto px-4 max-w-5xl">

        {/* Label */}
        <p className="text-primary font-semibold uppercase tracking-widest text-xs mb-3 text-center">Perché CoraJE?</p>

        {/* Headline */}
        <h2 className="text-3xl md:text-5xl font-bold text-center text-foreground tracking-tight mb-4" data-testid="story-title">
          Non è un acronimo.<br className="hidden md:block" />
          <span className="gradient-text">È una storia.</span>
        </h2>
        <p className="text-muted-foreground text-center text-base md:text-lg font-light mb-12 md:mb-20 max-w-xl mx-auto">
          Un nome spagnolo, un cuore italiano e la convinzione che il coraggio sia l'unica strategia che non va mai fuori moda.
        </p>

        {/* Two column: name meaning + Jessica card */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start mb-16 md:mb-24">

          {/* Left: name breakdown */}
          <div className="space-y-6">
            <div className="flex items-start gap-4 p-5 rounded-2xl border border-border bg-card">
              <span className="text-3xl font-black gradient-text shrink-0 leading-none mt-0.5">Co·ra</span>
              <div>
                <p className="text-foreground font-semibold mb-1">La radice di <em>corazón</em></p>
                <p className="text-muted-foreground text-sm leading-relaxed">Perché anche nel digital marketing, prima o poi, ci metti sempre il cuore.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-5 rounded-2xl border border-border bg-card">
              <span className="text-3xl font-black gradient-text shrink-0 leading-none mt-0.5">JE</span>
              <div>
                <p className="text-foreground font-semibold mb-1">Jessica — sono io.</p>
                <p className="text-muted-foreground text-sm leading-relaxed">E un po' di Spagna, perché ho deciso che una parte della mia vita doveva avere sangria inclusa.</p>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <p className="text-muted-foreground text-sm">
                <span className="text-foreground font-medium">CORAJE</span> si legge <em>co-ra-he</em> — in spagnolo.
              </p>
              <button
                onClick={pronounceCoraje}
                title="Ascolta la pronuncia"
                className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-border bg-card hover:border-primary/50 text-muted-foreground hover:text-primary transition-all shrink-0"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
                  <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
                  <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
                </svg>
              </button>
            </div>

            <blockquote className="border-l-2 border-primary pl-4 text-foreground font-medium italic text-sm md:text-base leading-relaxed text-muted-foreground">
              "CORAJE non è un acronimo. Sono io, ma soprattutto è ciò che porto nei progetti che costruisco."
            </blockquote>
          </div>

          {/* Right: Jessica card */}
          <div className="rounded-2xl border border-border bg-card p-6 md:p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-[#FF007A] to-[#9D00FF] opacity-5 blur-[60px] rounded-full translate-x-1/3 -translate-y-1/3 pointer-events-none" />
            <div className="flex items-center gap-4 mb-6">
              <img
                src="/jessica.png"
                alt="Jessica Roccia"
                className="w-14 h-14 rounded-full object-cover object-top ring-2 ring-primary/30 shrink-0"
              />
              <div>
                <h3 className="text-foreground text-lg font-bold">Jessica Roccia</h3>
                <p className="text-xs font-medium" style={{ color: '#FF007A' }}>Digital Marketing & Lead Generation</p>
              </div>
            </div>
            <div className="space-y-3 text-muted-foreground text-sm leading-relaxed">
              <p>
                Ho sempre avuto un problema: <strong className="text-foreground">la curiosità.</strong> Quella che ti porta a dire "vediamo come funziona" e finisce per ottimizzare campagne, funnel e CRM.
              </p>
              <p>
                Anni di esperienza in aziende e agenzie, soprattutto nel B2B, dove la lead generation non è una moda — è una questione di sopravvivenza.
              </p>
              <p className="text-foreground font-medium italic text-sm border-t border-border pt-3">
                "I dati sono fondamentali, ma le decisioni le prendono le persone."
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 mt-5 pt-5 border-t border-border">
              {[
                { val: 'B2B', label: 'Focus principale' },
                { val: '360°', label: 'Approccio' },
                { val: 'ROI', label: 'Obiettivo reale' },
              ].map(({ val, label }) => (
                <div key={label} className="text-center">
                  <p className="text-lg font-black gradient-text">{val}</p>
                  <p className="text-xs text-muted-foreground">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* What I do — light strip */}
        <div className="rounded-2xl border border-border bg-card p-6 md:p-10 mb-12 md:mb-16" data-testid="story-whatido-title">
          <p className="text-primary font-semibold uppercase tracking-widest text-xs mb-2">Cosa faccio oggi</p>
          <p className="text-foreground text-xl md:text-2xl font-bold mb-6 md:mb-8 leading-snug max-w-xl">
            Aiuto aziende a smettere di "fare marketing" e iniziare a generare opportunità vere.
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { num: '01', color: '#FF5E00', title: 'Basta attività senza strategia', desc: 'Visibilità senza conversioni non è marketing — è rumore.' },
              { num: '02', color: '#9D00FF', title: 'Lead reali, pipeline attiva', desc: 'Risultati misurabili che il tuo team commerciale può davvero lavorare.' },
            ].map(({ num, color, title, desc }) => (
              <div key={num} className="flex items-start gap-4 p-4 rounded-xl border border-border bg-background hover:border-primary/40 transition-all duration-300">
                <span className="text-2xl font-black shrink-0 leading-none mt-0.5" style={{ color }}>{num}</span>
                <div>
                  <p className="text-foreground font-semibold text-sm mb-1">{title}</p>
                  <p className="text-muted-foreground text-xs leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Philosophy — 3 compact cards */}
        <div data-testid="story-sense-title">
          <p className="text-primary font-semibold uppercase tracking-widest text-xs mb-2 text-center">La filosofia</p>
          <h3 className="text-foreground text-2xl md:text-3xl font-bold text-center mb-2">Il senso di CORAJE</h3>
          <p className="text-muted-foreground text-center text-sm font-light mb-8 max-w-lg mx-auto">
            Puoi avere tutti i tool del mondo, ma senza coraggio restano solo strumenti.
          </p>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              {
                icon: <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />,
                title: 'Evolvere, non solo esserci',
                desc: 'Crescita vera, non semplice visibilità.',
              },
              {
                icon: <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />,
                title: 'Coraggio nel DNA',
                desc: 'Chi teme di cambiare approccio non è il mio cliente ideale.',
              },
              {
                icon: <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />,
                title: 'Marketing come leva reale',
                desc: 'Ogni attività diventa un generatore di opportunità concrete.',
              },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="group rounded-2xl border border-border bg-card hover:border-primary/40 transition-all duration-300 p-5">
                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    {icon}
                  </svg>
                </div>
                <p className="text-foreground font-semibold text-sm mb-1.5 leading-snug">{title}</p>
                <p className="text-muted-foreground text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
