export function StoryMethod() {
  return (
    <section className="pb-12 md:pb-20 bg-background overflow-hidden">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="relative rounded-2xl md:rounded-3xl overflow-hidden" data-testid="story-whatido-title">
          <div className="absolute inset-0 bg-gradient-to-br from-[#2d3748] via-[#2d3748] to-[#1a1f2e]" />
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 left-0 w-96 h-96 bg-[#FF007A] blur-[120px] rounded-full -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#9D00FF] blur-[120px] rounded-full translate-x-1/2 translate-y-1/2" />
          </div>
          <div className="absolute right-0 top-0 bottom-0 w-2/5 hidden md:block pointer-events-none select-none" style={{ maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.55) 50%)', WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.55) 50%)' }}>
            <img src="/abstract-automation.png" alt="" width={640} height={480} loading="lazy" decoding="async" className="w-full h-full object-cover" style={{ opacity: 0.35 }} />
          </div>
          <div className="relative p-6 md:p-14">
            <p className="text-[#E8A0FF] font-semibold uppercase tracking-widest text-xs md:text-sm mb-3">Il metodo</p>
            <h3 className="text-white text-2xl md:text-4xl font-bold mb-5 md:mb-8 leading-tight">
              Lead Generation e Digital Marketing B2B: cosa faccio
            </h3>
            <p className="text-gray-300 text-base md:text-lg font-light mb-6 md:mb-8 max-w-xl">
              Aiuto aziende a fare una cosa semplice da dire, ma difficile da fare:
            </p>
            <div className="grid sm:grid-cols-2 gap-4 mb-8 md:mb-10">
              <div className="bg-white/5 border border-white/10 rounded-xl md:rounded-2xl p-5 md:p-6 flex items-start gap-4 transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_30px_rgba(255,0,122,0.08)]">
                <span className="text-2xl md:text-3xl font-black text-[#FF007A] leading-none shrink-0">01</span>
                <div>
                  <p className="text-white font-semibold text-base md:text-lg mb-1">Smettere di "fare marketing"</p>
                  <p className="text-gray-400 font-light text-sm">Basta attività senza strategia. Basta visibilità senza conversioni.</p>
                </div>
              </div>
              <div
                className="bg-white/5 rounded-xl md:rounded-2xl p-5 md:p-6 flex items-start gap-4 transition-all duration-300"
                style={{ border: '1px solid rgba(157,0,255,0.35)' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(157,0,255,0.7)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 0 30px rgba(157,0,255,0.12)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(157,0,255,0.35)'; (e.currentTarget as HTMLElement).style.boxShadow = ''; }}
              >
                <span className="text-2xl md:text-3xl font-black text-[#BF7FFF] leading-none shrink-0">02</span>
                <div>
                  <p className="text-white font-semibold text-base md:text-lg mb-1">Iniziare a generare opportunità vere</p>
                  <p className="text-gray-400 font-light text-sm">Lead reali, pipeline attiva, risultati misurabili.</p>
                </div>
              </div>
            </div>
            <p className="text-gray-300 font-light text-sm md:text-base max-w-2xl leading-relaxed">
              Lavoro con aziende che hanno un obiettivo chiaro: crescere. E che sanno che, per farlo, serve una cosa spesso sottovalutata: il coraggio (sì, il famoso{" "}
              <span className="text-white italic">coraje</span>) di cambiare approccio.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
