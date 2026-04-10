
export function Story() {
  return (
    <section id="story" className="py-24 bg-background">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-8 text-foreground tracking-tight" data-testid="story-title">
              Perché <span className="gradient-text">CoraJE?</span>
            </h2>
            <div className="space-y-5 text-lg text-muted-foreground font-light leading-relaxed">
              <p className="text-foreground font-medium text-xl">
                CORAJE (si legge co-ra-he, sì, proprio in spagnolo)
              </p>
              <p>
                No, non è un errore di battitura. E no, non è un nome scelto "perché suonava bene".
              </p>
              <p className="font-medium text-foreground">
                È una storia.
              </p>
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
                  <span>→ ed è anche "Je": Jessica. E sì, anche un po' di Spagna, perché ho deciso che una parte della mia vita doveva avere sangria inclusa.</span>
                </li>
              </ul>
              <p className="pl-6 border-l-4 border-primary text-foreground font-medium italic">
                "CORAJE non è un acronimo. Sono io, ma soprattutto è ciò che porto nei progetti che costruisco."
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="relative">
              <div className="bg-[#2d3748] rounded-3xl p-8 relative overflow-hidden shadow-xl">
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#FF007A] to-[#9D00FF] opacity-10 blur-[60px] rounded-full translate-x-1/3 -translate-y-1/3" />
                <h3 className="text-white text-2xl font-bold mb-1">Jessica Roccia</h3>
                <p className="text-[#FF007A] font-medium mb-6">Digital Marketing Strategist</p>
                <div className="space-y-4 text-gray-300 font-light leading-relaxed text-base">
                  <p>
                    Nella vita ho sempre avuto un problema: la curiosità. Quella che ti porta a dire "vediamo come funziona" e poi si ritrova a ottimizzare campagne, funnel, CRM, Ads e anche un po' la vita degli altri.
                  </p>
                  <p className="text-white font-medium">E sì.</p>
                  <p>
                    Ho scelto il marketing perché è uno dei pochi linguaggi che unisce tutto questo: analisi e creatività, numeri e intuizione, strategia e relazione.
                  </p>
                  <p>
                    Lavoro da anni nel digital marketing, tra aziende e agenzie strutturate in contesti multinazionali, soprattutto nel mondo B2B, dove la lead generation non è una moda, ma una questione di sopravvivenza.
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

            <div className="bg-muted/40 border border-border rounded-2xl p-7 space-y-4">
              <h3 className="text-foreground font-bold text-xl" data-testid="story-whatido-title">Cosa faccio oggi</h3>
              <p className="text-muted-foreground font-light leading-relaxed">
                Oggi aiuto aziende a fare una cosa semplice da dire ma difficile da fare:
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-3 text-foreground font-medium">
                  <span className="text-primary text-lg shrink-0">→</span>
                  <span>smettere di "fare marketing"</span>
                </li>
                <li className="flex items-start gap-3 text-foreground font-medium">
                  <span className="text-primary text-lg shrink-0">→</span>
                  <span>e iniziare a generare opportunità vere</span>
                </li>
              </ul>
              <p className="text-muted-foreground font-light leading-relaxed">
                Lavoro con aziende che hanno un obiettivo chiaro: crescere. E che sanno che, per farlo, serve una cosa spesso sottovalutata: il coraggio (sì, il famoso <em className="text-primary font-medium not-italic">coraje</em>) di cambiare approccio.
              </p>
            </div>

            <div className="pl-6 border-l-4 border-primary">
              <p className="text-muted-foreground font-light italic text-base leading-relaxed">
                "Se cerchi solo visibilità, non siamo la scelta giusta."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
