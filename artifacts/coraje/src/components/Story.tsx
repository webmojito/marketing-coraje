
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
    <section id="story" className="py-16 md:py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-4 max-w-5xl">

        {/* Top: name origin + bio */}
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-start">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-8 text-foreground tracking-tight" data-testid="story-title">
              Perché <span className="gradient-text">CoraJE?</span>
            </h2>
            <div className="space-y-5 text-lg text-muted-foreground font-light leading-relaxed">
              <p className="text-foreground font-medium text-xl flex items-center gap-2 flex-wrap">
                CORAJE (si legge co-ra-he, sì, proprio in spagnolo)
                <button
                  onClick={pronounceCoraje}
                  title="Ascolta la pronuncia in spagnolo"
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-colors shrink-0"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
                    <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
                    <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
                  </svg>
                </button>
              </p>
              <p>
                No, non è un errore di battitura. E no, non è un nome scelto "perché suonava bene".
              </p>
              <p className="font-medium text-foreground">È una storia.</p>
              <p>
                In spagnolo significa coraggio. E fin qui ci siamo. Ma poi si complica (come tutte le cose interessanti).
              </p>
              <p className="font-semibold text-foreground">CORAJE è:</p>
              <ul className="space-y-3 pl-4">
                <li className="flex gap-3">
                  <span className="text-primary font-bold shrink-0">Cora</span>
                  <span>→ è la radice di <em>corazón</em>, perché anche nel digital marketing, prima o poi, ci metti sempre il cuore (anche quando dici di no)</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold shrink-0">Je</span>
                  <span>→ ed è anche "Je": Jessica.</span>
                </li>
              </ul>
              <p className="text-muted-foreground italic pl-4">E sì, anche un po' di Spagna, perché ho deciso che una parte della mia vita doveva avere sangria inclusa.</p>
              <p className="pl-6 border-l-4 border-primary text-foreground font-medium italic">
                "CORAJE non è un acronimo. Sono io, ma soprattutto è ciò che porto nei progetti che costruisco."
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-[#2d3748] rounded-3xl p-8 relative overflow-hidden shadow-xl">
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#FF007A] to-[#9D00FF] opacity-10 blur-[60px] rounded-full translate-x-1/3 -translate-y-1/3" />
              <div className="flex items-center gap-4 mb-6">
                <img
                  src="/jessica.png"
                  alt="Jessica Roccia"
                  className="w-16 h-16 rounded-full object-cover object-top ring-2 ring-primary/50 shrink-0"
                />
                <div>
                  <h3 className="text-white text-2xl font-bold mb-0.5">Jessica Roccia</h3>
                  <p className="gradient-text font-medium text-sm">Digital Marketing Strategist & Lead Generation Expert</p>
                </div>
              </div>
              <div className="space-y-4 text-gray-300 font-light leading-relaxed text-base">
                <p>
                  Nella vita ho sempre avuto un problema: <strong className="text-[#FF007A] font-bold">la curiosità.</strong> Quella che ti porta a dire "vediamo come funziona" e poi si ritrova a ottimizzare campagne, funnel, CRM, Ads e anche un po' la vita degli altri.
                </p>
                <p>
                  <span className="text-white font-medium">E sì.</span> Ho scelto il marketing perché è uno dei pochi linguaggi che unisce tutto questo: analisi e creatività, numeri e intuizione, strategia e relazione.
                </p>
                <p>
                  Lavoro da anni nel digital marketing, tra aziende e agenzie strutturate in contesti multinazionali, soprattutto nel mondo B2B, dove la lead generation non è una moda, ma <strong className="text-[#FF007A] font-bold">una questione di sopravvivenza.</strong>
                </p>
                <p>
                  Ho gestito strategie multicanale, campagne adv, automation, CRM in contesti strutturati e multinazionali. Tradotto: se c'è un canale digitale che genera lead, probabilmente ci ho litigato almeno una volta.
                </p>
                <p className="text-white font-medium italic">
                  "E nel frattempo ho imparato una cosa semplice: i dati sono fondamentali, ma le decisioni le prendono le persone."
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Cosa faccio oggi — full width */}
        <div className="mt-24 relative rounded-3xl overflow-hidden" data-testid="story-whatido-title">
          <div className="absolute inset-0 bg-gradient-to-br from-[#2d3748] via-[#2d3748] to-[#1a1f2e]" />
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 left-0 w-96 h-96 bg-[#FF007A] blur-[120px] rounded-full -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#9D00FF] blur-[120px] rounded-full translate-x-1/2 translate-y-1/2" />
          </div>
          <div className="relative p-10 md:p-14">
            <p className="text-[#FF007A] font-semibold uppercase tracking-widest text-sm mb-3">Il metodo</p>
            <h3 className="text-white text-3xl md:text-4xl font-bold mb-8 max-w-2xl leading-tight">
              Cosa faccio oggi
            </h3>
            <p className="text-gray-300 text-lg font-light mb-8 max-w-xl">
              Aiuto aziende a fare una cosa semplice da dire ma difficile da fare:
            </p>
            <div className="grid md:grid-cols-2 gap-4 mb-10">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex items-start gap-4">
                <span className="text-3xl font-black text-[#FF007A] leading-none shrink-0">01</span>
                <div>
                  <p className="text-white font-semibold text-lg mb-1">Smettere di "fare marketing"</p>
                  <p className="text-gray-400 font-light text-sm">Basta attività senza strategia. Basta visibilità senza conversioni.</p>
                </div>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex items-start gap-4">
                <span className="text-3xl font-black text-[#9D00FF] leading-none shrink-0">02</span>
                <div>
                  <p className="text-white font-semibold text-lg mb-1">Iniziare a generare opportunità vere</p>
                  <p className="text-gray-400 font-light text-sm">Lead reali, pipeline attiva, risultati misurabili.</p>
                </div>
              </div>
            </div>
            <p className="text-gray-300 font-light text-base max-w-2xl leading-relaxed">
              Lavoro con aziende che hanno un obiettivo chiaro: crescere. E che sanno che, per farlo, serve una cosa spesso sottovalutata: il coraggio (sì, il famoso{" "}
              <span className="text-[#FF007A] font-semibold italic">coraje</span>) di cambiare approccio.
            </p>
          </div>
        </div>

        {/* Il senso di CORAJE — 3 promise cards */}
        <div className="mt-16" data-testid="story-sense-title">
          <p className="text-primary font-semibold uppercase tracking-widest text-sm mb-3 text-center">La filosofia</p>
          <h3 className="text-foreground text-3xl md:text-4xl font-bold text-center mb-4">Il senso di CORAJE</h3>
          <p className="text-muted-foreground text-center text-lg font-light mb-2 max-w-2xl mx-auto">
            Un mix di strategia, concretezza e intuito umano.
          </p>
          <p className="text-muted-foreground text-center font-light mb-10 max-w-2xl mx-auto">
            Nel digital marketing puoi avere tutti i tool del mondo, ma senza coraggio… restano solo strumenti.
          </p>
          <p className="text-foreground font-semibold text-center text-lg mb-8">Ma soprattutto è una promessa:</p>
          <div className="grid md:grid-cols-3 gap-5">
            <div className="group rounded-2xl border border-border bg-background hover:border-primary/50 hover:shadow-[0_0_30px_rgba(255,0,122,0.08)] transition-all duration-300 p-7">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <p className="text-foreground font-semibold text-lg mb-2 leading-snug">Evolvere, non solo esserci</p>
              <p className="text-muted-foreground font-light text-sm leading-relaxed">Lavorare con aziende che non si accontentano della visibilità, ma vogliono crescita vera.</p>
            </div>
            <div className="group rounded-2xl border border-border bg-background hover:border-primary/50 hover:shadow-[0_0_30px_rgba(255,0,122,0.08)] transition-all duration-300 p-7">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <p className="text-foreground font-semibold text-lg mb-2 leading-snug">Strategie per chi ha coraggio nel DNA</p>
              <p className="text-muted-foreground font-light text-sm leading-relaxed">Chi ha paura di cambiare approccio non è il mio cliente ideale. E va bene così.</p>
            </div>
            <div className="group rounded-2xl border border-border bg-background hover:border-primary/50 hover:shadow-[0_0_30px_rgba(255,0,122,0.08)] transition-all duration-300 p-7">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="text-foreground font-semibold text-lg mb-2 leading-snug">Marketing come leva reale</p>
              <p className="text-muted-foreground font-light text-sm leading-relaxed">Trasformare ogni attività di marketing in un generatore di opportunità concrete e misurabili.</p>
            </div>
          </div>
        </div>

        {/* Perché esistiamo — dramatic closing */}
        <div className="mt-16 relative" data-testid="story-why-title">
          <div className="text-center py-16 px-8 rounded-3xl border border-border relative overflow-hidden bg-muted/20">
            <div className="absolute inset-0 opacity-5">
              <div className="absolute inset-0 bg-gradient-to-br from-[#FF007A] via-transparent to-[#9D00FF]" />
            </div>
            <p className="text-primary font-semibold uppercase tracking-widest text-sm mb-6">Il coraggio di scegliere</p>
            <h3 className="text-foreground text-3xl md:text-5xl font-bold mb-10 leading-tight">Perché esistiamo</h3>
            <div className="max-w-xl mx-auto space-y-5 mb-12">
              <p className="text-muted-foreground text-xl font-light">Perché oggi non basta più comunicare.</p>
              <p className="text-foreground text-2xl md:text-3xl font-bold">Serve scegliere.</p>
              <p className="text-muted-foreground text-xl font-light">
                E chi sceglie di crescere davvero, prima o poi, incontra il coraggio.
              </p>
            </div>
            <p className="text-3xl md:text-5xl font-black gradient-text tracking-tight">CORAJE nasce lì.</p>
          </div>
        </div>

      </div>
    </section>
  );
}
