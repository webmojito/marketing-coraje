import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const references = [
  {
    id: 1,
    name: "Nome Cognome",
    role: "Sales Director",
    company: "Azienda S.r.l.",
    relation: "Cliente diretto",
    text: "Jessica ha trasformato completamente il nostro approccio alla lead generation. In pochi mesi abbiamo visto un aumento concreto delle opportunità qualificate nel funnel commerciale. Non solo strategia sulla carta, ma esecuzione vera, misurabile, con numeri reali.",
    initials: "NC"
  },
  {
    id: 2,
    name: "Nome Cognome",
    role: "CEO & Founder",
    company: "Startup Innovativa",
    relation: "Collaborazione diretta",
    text: "Lavorare con Jessica significa avere qualcuno che parla sia la lingua del marketing sia quella del business. Ha allineato marketing e sales in modo che non avevo mai visto fare prima. I lead che arrivano ora sono davvero pronti.",
    initials: "NC"
  },
  {
    id: 3,
    name: "Nome Cognome",
    role: "Marketing Manager",
    company: "Gruppo Industriale",
    relation: "Collaboratrice",
    text: "Jessica porta un mix raro: pensiero strategico e concretezza operativa. Ha costruito un sistema di automation che finalmente ci permette di tracciare ogni lead dalla prima interazione alla chiusura. Un cambio di paradigma.",
    initials: "NC"
  },
  {
    id: 4,
    name: "Nome Cognome",
    role: "Head of Sales",
    company: "Tech Company",
    relation: "Cliente diretto",
    text: "Finalmente un professionista che unisce visione strategica e operatività concreta. Jessica ha ridisegnato il nostro funnel di acquisizione da zero, portando risultati misurabili già nel primo trimestre.",
    initials: "NC"
  }
];

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

export function References() {
  const linkedinUrl = "https://www.linkedin.com/in/jessica-roccia-digital-marketing-manager?utm_source=share_via&utm_content=profile&utm_medium=member_ios";
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const prev = useCallback(() => {
    setCurrent(c => (c - 1 + references.length) % references.length);
  }, []);

  const next = useCallback(() => {
    setCurrent(c => (c + 1) % references.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(next, 5000);
    return () => clearInterval(t);
  }, [paused, next]);

  const ref = references[current];

  return (
    <section id="references" aria-label="Referenze e testimonianze clienti CORAJE" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 max-w-4xl">

        <div className="text-center mb-10">
          <p className="text-primary font-semibold uppercase tracking-widest text-sm mb-3">Cosa dicono</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground tracking-tight mb-4" data-testid="cases-title">
            Referenze
          </h2>
          <p className="text-muted-foreground font-light text-lg max-w-xl mx-auto">
            Parole di chi ha scelto il coraggio di crescere, e ha lavorato con me per farlo.
          </p>
        </div>

        {/* Slideshow */}
        <div
          className="relative"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Card */}
          <div
            key={current}
            className="bg-card border border-border rounded-3xl p-8 md:p-12 flex flex-col gap-6 shadow-sm"
            style={{ animation: 'fadeIn 0.4s ease' }}
            data-testid={`reference-card-${ref.id}`}
          >
            {/* Quote mark */}
            <svg className="w-10 h-10 text-primary/20" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
            </svg>

            <p className="text-foreground text-lg md:text-xl font-light leading-relaxed italic flex-1">
              "{ref.text}"
            </p>

            <div className="flex items-center justify-between flex-wrap gap-4 pt-2 border-t border-border">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#FF007A] to-[#9D00FF] flex items-center justify-center text-white font-bold shrink-0">
                  {ref.initials}
                </div>
                <div>
                  <p className="font-semibold text-foreground">{ref.name}</p>
                  <p className="text-muted-foreground text-sm">{ref.role} · {ref.company}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-medium text-[#0A66C2] bg-[#0A66C2]/8 border border-[#0A66C2]/15 rounded-full px-3 py-1">
                  {ref.relation}
                </span>
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#0A66C2] text-xs font-medium hover:underline"
                  data-testid={`reference-linkedin-${ref.id}`}
                >
                  <LinkedInIcon />
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between mt-6">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-border bg-card hover:border-primary/50 hover:text-primary flex items-center justify-center transition-colors"
              aria-label="Precedente"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {references.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setCurrent(i); setPaused(true); }}
                  className={`h-2 rounded-full transition-all duration-300 ${i === current ? 'w-8 bg-primary' : 'w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50'}`}
                  aria-label={`Vai alla referenza ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-border bg-card hover:border-primary/50 hover:text-primary flex items-center justify-center transition-colors"
              aria-label="Successiva"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* LinkedIn CTA */}
        <div className="flex justify-center mt-10">
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#0A66C2] hover:text-[#0A66C2]/80 bg-[#0A66C2]/8 hover:bg-[#0A66C2]/15 border border-[#0A66C2]/20 rounded-full px-5 py-2.5 transition-all"
            data-testid="linkedin-profile-link"
          >
            <LinkedInIcon />
            Leggi tutte le referenze su LinkedIn
          </a>
        </div>

      </div>
    </section>
  );
}
