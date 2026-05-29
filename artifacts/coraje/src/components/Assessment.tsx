export function Assessment() {
  return (
    <section
      id="assessment"
      aria-label="Assessment S-Marketing Maturity"
      className="py-16 md:py-24 bg-background scroll-mt-16 md:scroll-mt-20"
    >
      <div className="container mx-auto px-4 max-w-4xl">

        {/* Header */}
        <div className="text-center mb-10 md:mb-14">
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-widest mb-4"
            style={{ background: 'rgba(255,0,122,0.12)', border: '1.5px solid rgba(255,0,122,0.35)', color: '#FF007A' }}
          >
            <svg viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5">
              <path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.75.75 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25z"/>
            </svg>
            Servizio più richiesto
          </div>

          <p className="text-[#C2006A] font-semibold uppercase tracking-widest text-sm mb-3">Tool gratuito</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground tracking-tight mb-4" data-testid="assessment-title">
            Assessment S‑Marketing Maturity
          </h2>
          <p className="text-muted-foreground font-light text-lg max-w-2xl mx-auto">
            Scopri in pochi minuti a che punto è la tua azienda nel percorso di integrazione tra marketing e vendite. Il primo passo per una strategia di crescita davvero efficace.
          </p>
        </div>

        {/* iFrame embed */}
        <div
          className="rounded-3xl overflow-hidden"
          style={{
            border: '1px solid rgba(255,0,122,0.20)',
            boxShadow: '0 0 60px rgba(255,0,122,0.08), 0 20px 60px rgba(0,0,0,0.4)',
          }}
        >
          {/* Top accent bar */}
          <div className="h-1 w-full" style={{ background: 'linear-gradient(90deg, #FF007A 0%, #FF5E00 50%, #9D00FF 100%)' }} />

          <iframe
            src="https://marketing-assessment-tool.replit.app"
            title="Assessment S-Marketing Maturity"
            className="w-full"
            style={{ height: '780px', border: 'none', display: 'block' }}
            loading="lazy"
            allow="clipboard-write"
          />
        </div>

        {/* Footer CTA */}
        <p className="text-center text-muted-foreground text-sm mt-6">
          Hai domande sui risultati?{' '}
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
            className="font-semibold transition-colors hover:text-[#FF007A]"
            style={{ color: '#FF007A' }}
          >
            Parliamone insieme →
          </button>
        </p>

      </div>
    </section>
  );
}
