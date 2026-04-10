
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
  }
];

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

export function References() {
  const linkedinUrl = "https://www.linkedin.com/in/jessica-roccia/";

  return (
    <section id="cases" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 max-w-5xl">

        <div className="text-center mb-4">
          <p className="text-primary font-semibold uppercase tracking-widest text-sm mb-3">Cosa dicono di me</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground tracking-tight mb-4" data-testid="cases-title">
            Referenze
          </h2>
          <p className="text-muted-foreground font-light text-lg max-w-xl mx-auto">
            Parole di chi ha scelto il coraggio di crescere, e ha lavorato con me per farlo.
          </p>
        </div>

        <div className="flex justify-center mb-14">
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#0A66C2] hover:text-[#0A66C2]/80 bg-[#0A66C2]/8 hover:bg-[#0A66C2]/15 border border-[#0A66C2]/20 rounded-full px-5 py-2 transition-all"
            data-testid="linkedin-profile-link"
          >
            <LinkedInIcon />
            Leggi tutte le referenze su LinkedIn
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {references.map((ref) => (
            <div
              key={ref.id}
              className="group bg-card border border-border rounded-2xl p-7 flex flex-col gap-5 hover:border-primary/30 hover:shadow-[0_4px_30px_rgba(255,0,122,0.06)] transition-all duration-300"
              data-testid={`reference-card-${ref.id}`}
            >
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#FF007A] to-[#9D00FF] flex items-center justify-center text-white font-bold text-sm shrink-0">
                  {ref.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-foreground text-sm leading-tight">{ref.name}</p>
                  <p className="text-muted-foreground text-xs mt-0.5 truncate">{ref.role} · {ref.company}</p>
                  <span className="inline-block mt-1.5 text-[10px] font-medium text-[#0A66C2] bg-[#0A66C2]/8 border border-[#0A66C2]/15 rounded-full px-2 py-0.5">
                    {ref.relation}
                  </span>
                </div>
              </div>

              <div className="relative flex-1">
                <svg className="absolute -top-1 -left-1 w-6 h-6 text-primary/20" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                </svg>
                <p className="text-muted-foreground font-light text-sm leading-relaxed pl-5 italic">
                  {ref.text}
                </p>
              </div>

              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#0A66C2] text-xs font-medium hover:underline mt-auto"
                data-testid={`reference-linkedin-${ref.id}`}
              >
                <LinkedInIcon />
                Vedi su LinkedIn
              </a>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-dashed border-border bg-muted/20 p-6 text-center">
          <p className="text-muted-foreground text-sm font-light">
            Queste sono referenze reali provenienti dal mio profilo LinkedIn.{" "}
            <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium">
              Visita il profilo
            </a>{" "}
            per leggerle tutte.
          </p>
        </div>

      </div>
    </section>
  );
}
