import { useState } from 'react';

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
  const [spainOpen, setSpainOpen] = useState(false);
  const [jessicaOpen, setJessicaOpen] = useState(false);
  const [pronunciaOpen, setPronunciaOpen] = useState(false);
  return (
    <section id="story" aria-label="Chi è Jessica Roccia e perché CORAJE" className="pt-8 pb-16 md:pt-12 md:pb-28 bg-background overflow-hidden" itemScope itemType="https://schema.org/AboutPage">
      <div className="container mx-auto px-4 max-w-5xl">

        {/* Label */}
        <p className="text-primary font-semibold uppercase tracking-widest text-xs mb-6 text-center">Perché CoraJE?</p>

        {/* Headline */}
        <h2 className="text-3xl md:text-5xl font-bold text-center text-foreground tracking-tight mb-12" data-testid="story-title">
          Non è un acronimo.<br className="hidden md:block" />
          <span className="gradient-text">È una storia.</span>
        </h2>
        {/* CORAJE card — same style as Co·ra / JE */}
        <div
          className="relative overflow-hidden rounded-2xl flex flex-col transition-all duration-300 mb-8 md:mb-10 max-w-3xl mx-auto w-full hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(255,0,122,0.12)]"
        >
          <div className="h-0.5 w-full shrink-0" style={{ background: 'linear-gradient(90deg, #FF007A 0%, #FF5E00 50%, #9D00FF 100%)' }} />
          <div className="p-6 text-center">
            <p className="text-foreground font-semibold mb-1">Un nome spagnolo, un cuore italiano.</p>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">La convinzione che il coraggio sia l'unica strategia che non va mai fuori moda.</p>
            <button
              onClick={() => setPronunciaOpen(o => !o)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold transition-all"
              style={{ color: '#9D00FF' }}
            >
              <svg
                viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5 shrink-0"
                style={{ transform: pronunciaOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.25s ease' }}
              >
                <path d="M8 10.5a.5.5 0 0 1-.354-.146l-4-4a.5.5 0 0 1 .708-.708L8 9.293l3.646-3.647a.5.5 0 0 1 .708.708l-4 4A.5.5 0 0 1 8 10.5z"/>
              </svg>
              {!pronunciaOpen && 'Scopri come si pronuncia'}
            </button>
            {pronunciaOpen && (
              <div className="mt-4 pt-4 border-t space-y-3 text-center" style={{ borderColor: 'rgba(255,0,122,0.2)', animation: 'fadeIn 0.3s ease' }}>
                <p
                  className="text-4xl md:text-5xl font-black tracking-tight leading-none"
                  style={{ background: 'linear-gradient(90deg, #FF007A, #FF5E00, #9D00FF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}
                >
                  CORAJE
                </p>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-muted-foreground text-xs font-mono tracking-widest">/ ko · ˈra · xe /</span>
                  <button
                    onClick={pronounceCoraje}
                    title="Ascolta la pronuncia in spagnolo"
                    className="inline-flex items-center justify-center w-6 h-6 rounded-full border border-border bg-card hover:border-primary/50 text-muted-foreground hover:text-primary transition-all shrink-0"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3">
                      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
                      <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
                      <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
                    </svg>
                  </button>
                </div>
                <div className="space-y-2 text-muted-foreground text-sm leading-relaxed">
                  <p>No, non è un errore di battitura. E no, non è un nome scelto "perché suonava bene".</p>
                  <p>In spagnolo significa <span className="gradient-text font-semibold">coraggio</span>. E fin qui ci siamo. Ma poi si complica (come tutte le cose interessanti).</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Co·ra + JE cards — side by side */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-16 md:mb-24">

          {/* Co·ra card */}
          <div className="relative overflow-hidden rounded-2xl flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(255,0,122,0.12)]">
            <div className="h-0.5 w-full shrink-0" style={{ background: 'linear-gradient(90deg, #FF007A 0%, #FF5E00 50%, #9D00FF 100%)' }} />
            <div className="p-6 flex flex-col flex-1">
              <span className="text-3xl font-black block mb-3 leading-none" style={{ background: 'linear-gradient(90deg, #FF007A, #FF5E00, #9D00FF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Co·ra</span>
              <p className="text-foreground font-semibold mb-2">La radice di <em>corazón</em></p>
              <p className="text-muted-foreground text-sm leading-relaxed">Perché nel digital marketing, prima o poi, ci metti sempre il cuore ( anche quando dici di no).</p>
              <button
                onClick={() => { setSpainOpen(o => !o); setJessicaOpen(false); setPronunciaOpen(false); }}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold transition-all"
                style={{ color: '#9D00FF' }}
              >
                <svg viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5 shrink-0" style={{ transform: spainOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.25s ease' }}>
                  <path d="M8 10.5a.5.5 0 0 1-.354-.146l-4-4a.5.5 0 0 1 .708-.708L8 9.293l3.646-3.647a.5.5 0 0 1 .708.708l-4 4A.5.5 0 0 1 8 10.5z"/>
                </svg>
                {!spainOpen && 'Scopri una curiosità'}
              </button>
              {spainOpen && (
                <div className="mt-4 pt-4 border-t text-sm text-muted-foreground leading-relaxed space-y-1" style={{ borderColor: 'rgba(255,0,122,0.2)', animation: 'fadeIn 0.3s ease' }}>
                  <p className="text-foreground font-medium text-xs">E sì, anche un po' di Spagna.</p>
                  <p>Ho vissuto vicino a Siviglia e dal quel giorno ho deciso che una parte della mia vita avrebbe avuto sangria inclusa.</p>
                </div>
              )}
            </div>
          </div>

          {/* JE card */}
          <div className="relative overflow-hidden rounded-2xl flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(157,0,255,0.12)]">
            <div className="h-0.5 w-full shrink-0" style={{ background: 'linear-gradient(90deg, #FF007A 0%, #FF5E00 50%, #9D00FF 100%)' }} />
            <div className="p-6 flex flex-col flex-1">
              <span className="text-3xl font-black block mb-3 leading-none" style={{ background: 'linear-gradient(90deg, #FF007A, #FF5E00, #9D00FF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>JE</span>
              <p className="text-foreground font-semibold mb-2">Ed è anche "Je": <em>Jessica</em>.</p>
              <p className="text-muted-foreground text-sm leading-relaxed">Credo che dietro ogni strategia efficace ci siano le persone e che l'empatia non sia solo un valore aggiunto, ma la base per raggiungere qualsiasi traguardo.</p>
              <button
                onClick={() => { setJessicaOpen(o => !o); setSpainOpen(false); setPronunciaOpen(false); }}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold transition-all"
                style={{ color: '#9D00FF' }}
              >
                <svg viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5 shrink-0" style={{ transform: jessicaOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.25s ease' }}>
                  <path d="M8 10.5a.5.5 0 0 1-.354-.146l-4-4a.5.5 0 0 1 .708-.708L8 9.293l3.646-3.647a.5.5 0 0 1 .708.708l-4 4A.5.5 0 0 1 8 10.5z"/>
                </svg>
                {!jessicaOpen && 'Scopri chi sono'}
              </button>
              {jessicaOpen && (
                <div className="mt-4 pt-4 border-t space-y-3" style={{ borderColor: 'rgba(255,0,122,0.2)', animation: 'fadeIn 0.3s ease' }}>
                  <div className="flex items-center gap-3">
                    <img src="/jessica.png" alt="Jessica Roccia" className="w-10 h-10 rounded-full object-cover object-top ring-2 shrink-0" style={{ ringColor: 'rgba(255,0,122,0.3)' }} />
                    <div>
                      <p className="text-foreground font-bold text-sm"><em>Jessica</em> Roccia</p>
                      <p className="text-xs gradient-text font-medium leading-snug">Digital Marketing Strategist & Lead Generation Expert</p>
                    </div>
                  </div>
                  <div className="space-y-2 text-muted-foreground text-sm leading-relaxed">
                    <p>Nella vita ho sempre avuto un problema: <strong className="text-foreground font-semibold">la curiosità.</strong> Quella che ti porta a dire "vediamo come funziona" e poi si ritrova a ottimizzare campagne, funnel, CRM, Ads e anche un po' la vita degli altri.</p>
                    <p>E sì, ho scelto il marketing perché è uno dei pochi linguaggi che unisce tutto questo: analisi e creatività, numeri e intuizione, strategia e relazione.</p>
                    <p>Lavoro da anni nel digital marketing, tra aziende e agenzie strutturate in contesti multinazionali, soprattutto nel mondo B2B, dove la lead generation non è una moda, ma <strong className="text-foreground font-semibold">una questione di sopravvivenza.</strong></p>
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>

        {/* Cosa faccio oggi */}
        <div className="mt-12 md:mt-24 relative rounded-2xl md:rounded-3xl overflow-hidden" data-testid="story-whatido-title">
          <div className="absolute inset-0 bg-gradient-to-br from-[#2d3748] via-[#2d3748] to-[#1a1f2e]" />
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 left-0 w-96 h-96 bg-[#FF007A] blur-[120px] rounded-full -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#9D00FF] blur-[120px] rounded-full translate-x-1/2 translate-y-1/2" />
          </div>
          <div className="relative p-6 md:p-14">
            <p className="text-[#FF007A] font-semibold uppercase tracking-widest text-xs md:text-sm mb-3">Il metodo</p>
            <h3 className="text-white text-2xl md:text-4xl font-bold mb-5 md:mb-6 leading-tight">
              Cosa faccio oggi
            </h3>
            <p className="text-gray-300 text-base md:text-lg font-light mb-2 max-w-2xl leading-relaxed">
              Niente campagne spot.<br className="hidden md:block" />
              Solo risultati che restano.
            </p>
            <p className="text-gray-400 font-light text-sm md:text-base max-w-2xl mb-8 md:mb-10 leading-relaxed">
              Per aziende B2B che vogliono crescere davvero: costruiamo strategie su misura orientate ai lead qualificati, con metriche chiare e nessuno spreco di budget.
            </p>
            <div className="grid sm:grid-cols-3 gap-4">
              {/* Lead qualificati */}
              <div className="bg-white/5 border border-white/10 rounded-xl md:rounded-2xl p-5 flex flex-col gap-3 transition-all duration-300 hover:border-[#FF007A]/50 hover:shadow-[0_0_28px_rgba(255,0,122,0.10)]">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style={{ background: 'rgba(255,0,122,0.12)' }}>
                  <svg className="w-4.5 h-4.5" viewBox="0 0 24 24" fill="none" stroke="#FF007A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <circle cx="12" cy="12" r="6" />
                    <circle cx="12" cy="12" r="2" />
                  </svg>
                </div>
                <div>
                  <p className="text-white font-semibold text-sm md:text-base mb-1">Lead qualificati</p>
                  <p className="text-gray-400 font-light text-xs md:text-sm leading-relaxed">Contatti reali, pronti ad acquistare. Zero dispersione.</p>
                </div>
              </div>
              {/* ROI misurabile */}
              <div className="bg-white/5 rounded-xl md:rounded-2xl p-5 flex flex-col gap-3 transition-all duration-300 hover:border-[#9D00FF]/50 hover:shadow-[0_0_28px_rgba(157,0,255,0.10)]" style={{ border: '1px solid rgba(157,0,255,0.25)' }}>
                <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style={{ background: 'rgba(157,0,255,0.12)' }}>
                  <svg className="w-4.5 h-4.5" viewBox="0 0 24 24" fill="none" stroke="#9D00FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                    <polyline points="16 7 22 7 22 13" />
                  </svg>
                </div>
                <div>
                  <p className="text-white font-semibold text-sm md:text-base mb-1">ROI misurabile</p>
                  <p className="text-gray-400 font-light text-xs md:text-sm leading-relaxed">Metriche chiare, budget ottimizzato, risultati tracciabili.</p>
                </div>
              </div>
              {/* Approccio concreto */}
              <div className="bg-white/5 rounded-xl md:rounded-2xl p-5 flex flex-col gap-3 transition-all duration-300 hover:border-[#FF5E00]/50 hover:shadow-[0_0_28px_rgba(255,94,0,0.10)]" style={{ border: '1px solid rgba(255,94,0,0.25)' }}>
                <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style={{ background: 'rgba(255,94,0,0.12)' }}>
                  <svg className="w-4.5 h-4.5" viewBox="0 0 24 24" fill="none" stroke="#FF5E00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 12l2 2 4-4" />
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-white font-semibold text-sm md:text-base mb-1">Approccio concreto</p>
                  <p className="text-gray-400 font-light text-xs md:text-sm leading-relaxed">Strategie su misura, nessuna soluzione preconfezionata.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Il senso di CORAJE */}
        <div className="mt-12 md:mt-16" data-testid="story-sense-title">
          <p className="text-primary font-semibold uppercase tracking-widest text-xs md:text-sm mb-3 text-center">La filosofia</p>
          <h3 className="text-foreground text-2xl md:text-4xl font-bold text-center mb-3 md:mb-4">Il senso di CORAJE</h3>
          <p className="text-muted-foreground text-center text-base md:text-lg font-light mb-2 max-w-2xl mx-auto">
            Un mix di strategia, concretezza e intuito umano.
          </p>
          <p className="text-muted-foreground text-center font-light text-sm md:text-base mb-8 md:mb-10 max-w-2xl mx-auto">
            Nel digital marketing puoi avere tutti i tool del mondo, ma senza coraggio… restano solo strumenti.
          </p>

          <div className="sr-grid grid sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-5">
            <div className="group rounded-2xl border border-border bg-background hover:border-primary/50 hover:shadow-[0_0_30px_rgba(255,0,122,0.08)] transition-all duration-300 p-6 md:p-7">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4 md:mb-5">
                <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <p className="text-foreground font-semibold text-base md:text-lg mb-2 leading-snug">Evolvere, non solo esserci</p>
              <p className="text-muted-foreground font-light text-sm leading-relaxed">Lavorare con aziende che non si accontentano della visibilità, ma vogliono crescita vera.</p>
            </div>
            <div className="group rounded-2xl border border-border bg-background hover:border-primary/50 hover:shadow-[0_0_30px_rgba(255,0,122,0.08)] transition-all duration-300 p-6 md:p-7">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4 md:mb-5">
                <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <p className="text-foreground font-semibold text-base md:text-lg mb-2 leading-snug">Strategie per chi ha coraggio nel DNA</p>
              <p className="text-muted-foreground font-light text-sm leading-relaxed">Chi ha paura di cambiare approccio non è il mio cliente ideale. E va bene così.</p>
            </div>
            <div className="group rounded-2xl border border-border bg-background hover:border-primary/50 hover:shadow-[0_0_30px_rgba(255,0,122,0.08)] transition-all duration-300 p-6 md:p-7 sm:col-span-2 md:col-span-1">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4 md:mb-5">
                <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="text-foreground font-semibold text-base md:text-lg mb-2 leading-snug">Marketing come leva reale</p>
              <p className="text-muted-foreground font-light text-sm leading-relaxed">Trasformare ogni attività di marketing in un generatore di opportunità concrete e misurabili.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
