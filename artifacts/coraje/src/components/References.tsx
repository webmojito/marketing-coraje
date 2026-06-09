import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Monitor, ShieldCheck, Megaphone, TrendingUp, type LucideIcon } from "lucide-react";

const references: { id: number; role: string; sector: string; highlight: string; text: string; icon: LucideIcon }[] = [
  {
    id: 1,
    role: "Senior Digital Marketing",
    sector: "Settore IT",
    icon: Monitor,
    highlight: "Unisce strategia e creatività con risultati davvero tangibili.",
    text: "Ho avuto la fortuna di lavorare con Jessica, una professionista che racchiude tutto ciò che si può desiderare: entusiasmo, creatività e una forte concretezza negli obiettivi. Esperta in lead generation, creazione di contenuti e adv. Quello che più la distingue è la sua energia inesauribile e la costante voglia di imparare, sperimentare e mettersi in gioco - con sorriso, curiosità e grinta contagiosa.",
  },
  {
    id: 2,
    role: "Product Manager",
    sector: "Settore Cybersecurity",
    icon: ShieldCheck,
    highlight: "Lavorare con Jessica è un enorme privilegio.",
    text: "In molti si definiscono \"marketer\". Ma poche persone capiscono davvero il marketing. Jessica è a tutti gli effetti una vera Marketing Manager: ha una capacità rara di comprendere prodotti, mercati e dinamiche competitive. Nei contesti più complessi trova sempre il punto centrale - il valore reale di un prodotto e la strategia Go-To-Market che lo porta al mercato. Professioniste così sono rare: intelligenti, veloci, strategiche e concrete nell'esecuzione.",
  },
  {
    id: 3,
    role: "Marketing & Communication Manager",
    sector: "Marketing Agency",
    icon: Megaphone,
    highlight: "Una maturità professionale che trascende i suoi anni.",
    text: "Determinata, precisa e proattiva. Ha costantemente dimostrato una straordinaria capacità di adattarsi alle sfide moderne del marketing digitale, combinando creatività e analisi. Ha gestito progetti complessi con una padronanza che di solito si osserva in professionisti senior. La sua energia positiva e l'impegno nel perseguire l'eccellenza sono contagiosi e hanno migliorato l'ambiente di lavoro per tutti noi.",
  },
  {
    id: 4,
    role: "Marketing & Sales Manager",
    sector: "Settore Finance",
    icon: TrendingUp,
    highlight: "Il suo stile diventa un vero e proprio marchio visivo e comunicativo.",
    text: "Posso dire senza esitazione che è la collega ideale. Unisce una visione strategica chiara a una forte attenzione ai dati, proponendo soluzioni orientate alla performance e alla lead generation. Le sue analisi sono sempre approfondite e data-driven, ma ciò che la distingue davvero è la creatività e la capacità di dare un'identità riconoscibile ai progetti - coerente e distintiva, in grado di rafforzare il posizionamento del brand.",
  },
];

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const LI_ICON = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 shrink-0">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const LINKEDIN_POSTS = [
  {
    url: "https://www.linkedin.com/posts/jessica-roccia-digital-marketing-manager_venerd%C3%AC-scorso-sono-stata-da-clickable-share-7464228870045745152-d3Ov/",
    tag: "Event",
    tagColor: "#FF007A",
    title: "Da Clickable: networking, AI e marketing del futuro",
    excerpt: "Venerdì scorso sono stata ospite di un evento straordinario. Tanti spunti su come l'AI sta cambiando il nostro modo di fare marketing e generare lead.",
  },
  {
    url: "https://www.linkedin.com/posts/jessica-roccia-digital-marketing-manager_blockchain-ugcPost-7460025848646135808-IvGv/",
    tag: "Blockchain",
    tagColor: "#9D00FF",
    title: "Blockchain & Marketing: tracciabilità come vantaggio competitivo",
    excerpt: "Come la tecnologia blockchain può diventare un asset di marketing per le aziende che vogliono differenziarsi e costruire fiducia nel mercato.",
  },
  {
    url: "https://www.linkedin.com/posts/jessica-roccia-digital-marketing-manager_techdrinks-ugcPost-7450833699748798464-YXGp/",
    tag: "TechDrinks",
    tagColor: "#FF5E00",
    title: "TechDrinks: connettere il mondo tech e il marketing",
    excerpt: "Networking tra professionisti tech, startup e marketer. Perché le idee migliori nascono sempre quando persone diverse si incontrano.",
  },
];

type Review =
  | { source: 'google'; name: string; initials: string; color: string; text: string }
  | { source: 'linkedin'; name: string; initials: string; color: string; jobTitle: string; text: string };

const ALL_REVIEWS: Review[] = [
  {
    source: 'google',
    name: "Erika Pieretti",
    initials: "E",
    color: "#EA4335",
    text: "Ho avuto il piacere di affidarmi a Jessica durante l'avvio della mia attività e il suo supporto è stato prezioso. Grazie alle sue consulenze marketing ho potuto definire meglio la mia offerta, organizzare la mia comunicazione e promuovere la mia attività in modo più efficace. Jessica è una professionista preparata, disponibile e molto concreta, capace di fornire consigli pratici e strategie realmente utili. Oltre alle sue competenze professionali, ciò che la contraddistingue è la sua grande bontà umana: è sempre pronta ad aiutare, ad ascoltare e a spiegare ogni cosa in modo chiaro e comprensibile, facendoti sentire supportata in ogni fase del percorso. La consiglio a chiunque stia avviando un progetto o voglia dare una spinta al proprio business. 5 stelle meritatissime!",
  },
  {
    source: 'linkedin',
    name: "Luca",
    initials: "L",
    color: "#0A66C2",
    jobTitle: "R&D Manager & AI · HiSolution MSP MSSP",
    text: "In molti si definiscono \"marketer\". Ma poche persone capiscono davvero il marketing. Ho avuto la fortuna di lavorare con Jessica su molti progetti e posso dire con certezza che lei appartiene a quella seconda categoria. Ridurre ciò che fa al ruolo di \"Digital Marketing Strategist\" sarebbe semplicemente sbagliato. Jessica è a tutti gli effetti una vera Marketing Manager, capace di governare il marketing nella sua interezza. Lavora con qualcosa di più profondo: la vera scienza del marketing. Ha una capacità rara di comprendere prodotti, mercati e dinamiche competitive con una velocità e una lucidità che ho visto in pochissime persone. Professioniste così sono rare: intelligenti, veloci, strategiche e allo stesso tempo estremamente concrete nell'esecuzione. Se cercate qualcuno che non si limiti a fare marketing, ma che lo comprenda davvero, lavorare con Jessica è un enorme privilegio. Io lo rifarei senza pensarci due volte.",
  },
  {
    source: 'google',
    name: "Marcello Candelise",
    initials: "MC",
    color: "#4285F4",
    text: "Jessica ha creato il mio profilo personale su Google curando ogni dettaglio: indirizzi, numero di telefono, contatto WhatsApp e fotografie della mia attività di insegnante di Tennis e Padel. È stata puntuale, precisa e chiarissima in ogni spiegazione. Sempre pronta a consigliarmi e a integrare nuovo materiale. Grazie al suo lavoro ho già ricevuto diversi contatti da persone interessate. Pertanto ho dato il suo contatto ad una mia collega di racchetta che aveva analoghe necessità. Insomma se cercate una consulente seria per la vostra visibilità su Google, social ecc. Jessica è la persona onesta e giusta che vi potrà consigliare. 5 stelle più che meritate.",
  },
  {
    source: 'linkedin',
    name: "Serena",
    initials: "S",
    color: "#0A66C2",
    jobTitle: "Senior Digital Marketing Specialist",
    text: "Ho avuto la fortuna di lavorare con Jessica, una professionista che racchiude tutto ciò che si può desiderare in una collega: entusiasmo, creatività e una forte concretezza negli obiettivi. Nel campo del digital marketing, Jessica è un vero punto di riferimento: esperta in lead generation, creazione di contenuti e adv, riesce sempre a unire strategia e creatività con risultati tangibili. Quello che più la distingue è la sua energia inesauribile e la costante voglia di imparare, sperimentare e mettersi in gioco. È la classica persona che non si ferma mai davanti a una sfida, ma la affronta con sorriso, curiosità e grinta contagiosa. In poche parole, una professionista straordinaria e una persona che ti entra nel cuore.",
  },
  {
    source: 'google',
    name: "Luca Ciappei",
    initials: "LC",
    color: "#673AB7",
    text: "Ho lavorato con Jessica per attività di lead generation e si è dimostrata da subito molto precisa e organizzata. Ha un approccio strutturato, segue ogni fase del lavoro con attenzione e non lascia nulla al caso. Ho apprezzato molto anche la sua empatia verso il cliente. Consigliatissima sia come persona che come professionista!",
  },
  {
    source: 'linkedin',
    name: "Radhe",
    initials: "R",
    color: "#0A66C2",
    jobTitle: "Product Development · HiSolution",
    text: "Secondo me Jessica è una professionista straordinaria, una di quelle persone che dà il meglio di sé di fronte a obiettivi ambiziosi da raggiungere in maniera proattiva. È aggiornata sulle ultime tecnologie e possiede una creatività fuori dal comune e una dedizione totale. Ma la caratteristica che più mi ha colpito è la sua integrità assoluta: Jessica è una persona di una sincerità e trasparenza rare. È stato un vero privilegio collaborare con lei e la raccomando vivamente a chiunque cerchi un valore aggiunto nel proprio team.",
  },
];

const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" xmlns="http://www.w3.org/2000/svg">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

const GoogleStars = () => (
  <div className="flex gap-0.5">
    {[...Array(5)].map((_, i) => (
      <svg key={i} viewBox="0 0 20 20" className="w-4 h-4" fill="#FBBC05">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
      </svg>
    ))}
  </div>
);

const LI_URL = "https://www.linkedin.com/in/jessica-roccia-digital-marketing-lead-generation/details/recommendations/?detailScreenTabIndex=0";
const GOOGLE_URL = "https://share.google/CUhmbWgvoM8pm9lzo";

function ReviewsSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = ALL_REVIEWS.length;

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setActive(a => (a + 1) % total), 5500);
    return () => clearInterval(t);
  }, [paused, total]);

  const review = ALL_REVIEWS[active];
  const isGoogle = review.source === 'google';

  const accentBar = isGoogle
    ? 'linear-gradient(90deg, #4285F4, #EA4335, #FBBC05, #34A853)'
    : 'linear-gradient(90deg, #0A66C2, #0077B5, #00A0DC)';

  const borderColor = isGoogle ? 'rgba(251,188,5,0.20)' : 'rgba(10,102,194,0.25)';
  const glowColor = isGoogle ? 'rgba(251,188,5,0.06)' : 'rgba(10,102,194,0.08)';
  const dotActive = isGoogle ? '#FBBC05' : '#0A66C2';

  return (
    <div className="mt-14 md:mt-18">
      {/* Header */}
      <div className="text-center mb-8">
        <p className="font-semibold uppercase tracking-widest text-sm mb-3 flex items-center justify-center gap-2" style={{ color: '#FBBC05' }}>
          <GoogleIcon />
          Recensioni &amp; Referenze
        </p>
        <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">Cosa dicono clienti e colleghi</h3>
        <p className="text-gray-400 text-sm">Google · LinkedIn — {total} testimonianze</p>
      </div>

      {/* Card */}
      <div
        className="relative rounded-3xl overflow-hidden max-w-2xl mx-auto"
        style={{
          background: 'linear-gradient(135deg, #1a1f2e 0%, #23293a 100%)',
          border: `1px solid ${borderColor}`,
          boxShadow: `0 0 40px ${glowColor}, 0 16px 48px rgba(0,0,0,0.35)`,
          transition: 'border-color 0.4s, box-shadow 0.4s',
        }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Top accent */}
        <div className="h-1 w-full" style={{ background: accentBar, transition: 'background 0.4s' }} />

        <div key={active} className="p-6 md:p-10" style={{ animation: 'slideInFromRight 0.45s cubic-bezier(0.16,1,0.3,1) both' }}>
          {/* Reviewer */}
          <div className="flex items-center gap-3 mb-5">
            <div
              className="w-11 h-11 rounded-full flex items-center justify-center shrink-0 text-white font-bold text-sm"
              style={{ background: review.color }}
            >
              {review.initials}
            </div>
            <div>
              <p className="text-white font-semibold text-sm">{review.name}</p>
              {isGoogle
                ? <GoogleStars />
                : <p className="text-gray-400 text-xs mt-0.5">{(review as Extract<Review, { source: 'linkedin' }>).jobTitle}</p>
              }
            </div>
            <div className="ml-auto shrink-0">
              {isGoogle ? <GoogleIcon /> : <LI_ICON />}
            </div>
          </div>

          {/* Review text */}
          <p className="text-gray-300 text-sm md:text-base leading-relaxed">
            "{review.text}"
          </p>

          {/* Footer */}
          <div className="mt-5 pt-4 border-t flex items-center justify-between" style={{ borderColor: 'rgba(255,255,255,0.07)' }}>
            {isGoogle ? (
              <a
                href={GOOGLE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold rounded-full px-3 py-1.5 transition-all hover:brightness-110"
                style={{ color: '#fff', background: 'rgba(66,133,244,0.18)', border: '1px solid rgba(66,133,244,0.35)' }}
              >
                <GoogleIcon />
                Verificata su Google
              </a>
            ) : (
              <a
                href={LI_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold rounded-full px-3 py-1.5 transition-all hover:brightness-110"
                style={{ color: '#fff', background: 'rgba(10,102,194,0.18)', border: '1px solid rgba(10,102,194,0.35)' }}
              >
                <LI_ICON />
                Verificata su LinkedIn
              </a>
            )}

            {/* Dots */}
            <div className="flex gap-1.5 items-center">
              {ALL_REVIEWS.map((r, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  aria-label={`Testimonianza ${i + 1}`}
                  className="rounded-full transition-all duration-300"
                  style={{
                    width: i === active ? 20 : 8,
                    height: 8,
                    background: i === active ? dotActive : 'rgba(255,255,255,0.18)',
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CTAs */}
      <div className="flex flex-wrap justify-center gap-3 mt-6">
        <a
          href={GOOGLE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium rounded-full px-5 py-2.5 transition-all hover:brightness-110"
          style={{ color: '#FBBC05', background: 'rgba(251,188,5,0.10)', border: '1.5px solid rgba(251,188,5,0.30)' }}
        >
          <GoogleIcon />
          Recensioni Google
          <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-3 h-3"><path d="M2 10L10 2M10 2H5M10 2v5"/></svg>
        </a>
        <a
          href={LI_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium rounded-full px-5 py-2.5 transition-all hover:brightness-110"
          style={{ color: '#0A66C2', background: 'rgba(10,102,194,0.10)', border: '1.5px solid rgba(10,102,194,0.30)' }}
        >
          <LI_ICON />
          Referenze LinkedIn
          <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-3 h-3"><path d="M2 10L10 2M10 2H5M10 2v5"/></svg>
        </a>
      </div>
    </div>
  );
}

function LinkedInPostsSection() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div className="mt-16 md:mt-20">
      <div className="text-center mb-10">
        <p className="font-semibold uppercase tracking-widest text-sm mb-3 flex items-center justify-center gap-2" style={{ color: '#0A66C2' }}>
          <LI_ICON />
          Dal mio LinkedIn
        </p>
        <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">Post recenti</h3>
        <p className="text-gray-400 text-base max-w-lg mx-auto">
          Aggiornamenti, riflessioni e progetti dal mio feed professionale.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {LINKEDIN_POSTS.map((post, i) => (
          <a
            key={i}
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            className="group rounded-2xl flex flex-col no-underline transition-all duration-300"
            style={{
              background: hovered === i
                ? `linear-gradient(135deg, ${post.tagColor}14 0%, #1a1f2e 100%)`
                : 'linear-gradient(135deg, #1a1f2e 0%, #23293a 100%)',
              border: `1px solid ${hovered === i ? post.tagColor + '55' : 'rgba(255,255,255,0.08)'}`,
              boxShadow: hovered === i ? `0 8px 32px ${post.tagColor}22` : '0 4px 20px rgba(0,0,0,0.2)',
            }}
          >
            {/* Top bar */}
            <div
              className="h-1 w-full rounded-t-2xl transition-all duration-300"
              style={{ background: hovered === i ? post.tagColor : 'rgba(255,255,255,0.08)' }}
            />

            <div className="flex flex-col gap-3 p-5 flex-1">
              {/* Tag */}
              <span
                className="self-start text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full"
                style={{ color: post.tagColor, background: post.tagColor + '18', border: `1px solid ${post.tagColor}33` }}
              >
                {post.tag}
              </span>

              {/* Title */}
              <h4 className="text-white font-bold text-base leading-snug">{post.title}</h4>

              {/* Excerpt */}
              <p className="text-gray-400 text-sm leading-relaxed flex-1">{post.excerpt}</p>

              {/* Footer */}
              <div
                className="flex items-center gap-2 text-xs font-semibold mt-2 transition-colors duration-200"
                style={{ color: hovered === i ? post.tagColor : 'rgba(255,255,255,0.40)' }}
              >
                <LI_ICON />
                Leggi su LinkedIn
                <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-3 h-3">
                  <path d="M2 10L10 2M10 2H5M10 2v5"/>
                </svg>
              </div>
            </div>
          </a>
        ))}
      </div>

      <div className="flex justify-center mt-8">
        <a
          href="https://www.linkedin.com/in/jessica-roccia-digital-marketing-manager"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium rounded-full px-5 py-2.5 transition-all hover:brightness-110"
          style={{ color: '#5BA4F5', background: 'rgba(10,102,194,0.12)', border: '1.5px solid rgba(10,102,194,0.35)' }}
        >
          <LI_ICON />
          Segui su LinkedIn
        </a>
      </div>
    </div>
  );
}

export function References() {
  const linkedinUrl = "https://www.linkedin.com/in/jessica-roccia-digital-marketing-manager?utm_source=share_via&utm_content=profile&utm_medium=member_ios";
  const linkedinRecommendationsUrl = "https://www.linkedin.com/in/jessica-roccia-digital-marketing-manager/details/recommendations/";
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const [animKey, setAnimKey] = useState(0);

  const prev = useCallback(() => {
    setDirection('prev');
    setCurrent(c => (c - 1 + references.length) % references.length);
    setAnimKey(k => k + 1);
  }, []);

  const next = useCallback(() => {
    setDirection('next');
    setCurrent(c => (c + 1) % references.length);
    setAnimKey(k => k + 1);
  }, []);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(next, 6000);
    return () => clearInterval(t);
  }, [paused, next]);

  const ref = references[current];
  const SectorIcon = ref.icon;

  return (
    <section id="cases" aria-label="Referenze e testimonianze clienti CORAJE" className="py-16 md:py-24 bg-background scroll-mt-16 md:scroll-mt-20">
      <div className="container mx-auto px-4 max-w-4xl">

        <div className="text-center mb-10 md:mb-14">
          <p className="text-[#C2006A] font-semibold uppercase tracking-widest text-sm mb-3">Cosa dicono</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground tracking-tight mb-4" data-testid="cases-title">
            Referenze
          </h2>
          <p className="text-muted-foreground font-light text-lg max-w-xl mx-auto">
            Parole di chi ha scelto il coraggio di crescere, e ha lavorato con me per farlo.
          </p>
        </div>

        {/* Slideshow */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Card — single container, no split between clip zone and controls */}
          <div
            className="relative overflow-hidden rounded-3xl flex flex-col"
            style={{
              background: 'linear-gradient(135deg, #1a1f2e 0%, #2d3748 100%)',
              border: '1px solid rgba(255,0,122,0.18)',
              boxShadow: '0 0 60px rgba(255,0,122,0.08), 0 20px 60px rgba(0,0,0,0.4)',
            }}
            data-testid={`reference-card-${ref.id}`}
          >
            {/* Top accent bar */}
            <div className="h-1 w-full" style={{ background: 'linear-gradient(90deg, #FF007A 0%, #FF5E00 50%, #9D00FF 100%)' }} />

            {/* Ambient glow */}
            <div className="absolute top-0 right-0 w-72 h-72 rounded-full pointer-events-none opacity-10"
              style={{ background: 'radial-gradient(circle, #FF007A 0%, transparent 70%)', transform: 'translate(30%, -30%)' }} />
            <div className="absolute bottom-0 left-0 w-56 h-56 rounded-full pointer-events-none opacity-8"
              style={{ background: 'radial-gradient(circle, #9D00FF 0%, transparent 70%)', transform: 'translate(-30%, 30%)' }} />

            {/* Animated content */}
            <div
              key={animKey}
              className="relative p-6 md:p-12 flex flex-col gap-6"
              style={{ animation: `${direction === 'next' ? 'slideInFromRight' : 'slideInFromLeft'} 0.55s cubic-bezier(0.16,1,0.3,1) both` }}
            >
              {/* Quote mark + highlight */}
              <div className="flex flex-col gap-3">
                <svg className="w-10 h-10 shrink-0 opacity-90" fill="url(#quoteGrad)" viewBox="0 0 24 24">
                  <defs>
                    <linearGradient id="quoteGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FF007A" />
                      <stop offset="100%" stopColor="#9D00FF" />
                    </linearGradient>
                  </defs>
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                </svg>
                <p className="text-white text-xl md:text-2xl font-bold leading-snug tracking-tight" style={{ fontStyle: 'italic' }}>
                  {ref.highlight}
                </p>
              </div>

              {/* Full text */}
              <p className="text-gray-400 text-sm md:text-base font-light leading-relaxed border-l-2 pl-4" style={{ borderColor: 'rgba(255,0,122,0.3)' }}>
                {ref.text}
              </p>

              {/* Footer: role + LinkedIn */}
              <div className="flex items-center justify-between flex-wrap gap-3 pt-4 border-t" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: 'linear-gradient(135deg, #FF007A 0%, #9D00FF 100%)', boxShadow: '0 0 16px rgba(255,0,122,0.35)' }}>
                    <SectorIcon className="w-5 h-5 text-white" strokeWidth={1.75} />
                  </div>
                  <div>
                    <p className="font-semibold text-white text-sm">{ref.role}</p>
                    <p className="text-gray-500 text-xs">{ref.sector}</p>
                  </div>
                </div>
                <a
                  href={linkedinRecommendationsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold rounded-full px-3 py-1.5 transition-all hover:brightness-110"
                  style={{ color: '#fff', background: '#0A66C2', boxShadow: '0 0 12px rgba(10,102,194,0.4)' }}
                  data-testid={`reference-linkedin-${ref.id}`}
                >
                  <LinkedInIcon />
                  Verificata su LinkedIn
                </a>
              </div>
            </div>

            {/* Navigation controls — inside the card */}
            {references.length > 1 && (
              <div className="relative z-10 flex items-center justify-between px-6 md:px-12 pb-6 gap-4">
                <button
                  onClick={prev}
                  className="w-9 h-9 rounded-full border border-white/15 bg-white/8 hover:bg-white/18 flex items-center justify-center transition-all"
                  aria-label="Precedente"
                >
                  <ChevronLeft className="w-5 h-5 text-white" />
                </button>

                <div className="flex gap-2 items-center">
                  {references.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => { setDirection(i > current ? 'next' : 'prev'); setCurrent(i); setAnimKey(k => k + 1); setPaused(true); }}
                      className="touch-exempt h-2 rounded-full transition-all duration-300"
                      style={{
                        width: i === current ? '2rem' : '0.5rem',
                        background: i === current ? 'linear-gradient(90deg, #FF007A, #9D00FF)' : 'rgba(255,255,255,0.18)',
                      }}
                      aria-label={`Vai alla referenza ${i + 1}`}
                    />
                  ))}
                </div>

                <button
                  onClick={next}
                  className="w-9 h-9 rounded-full border border-white/15 bg-white/8 hover:bg-white/18 flex items-center justify-center transition-all"
                  aria-label="Successiva"
                >
                  <ChevronRight className="w-5 h-5 text-white" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* LinkedIn CTA */}
        <div className="flex justify-center mt-10">
          <a
            href={linkedinRecommendationsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#0A66C2] hover:text-[#0A66C2]/80 bg-[#0A66C2]/8 hover:bg-[#0A66C2]/15 border border-[#0A66C2]/20 rounded-full px-5 py-2.5 transition-all"
            data-testid="linkedin-profile-link"
          >
            <LinkedInIcon />
            Leggi tutte le referenze su LinkedIn
          </a>
        </div>

        <ReviewsSection />

        <LinkedInPostsSection />

      </div>
    </section>
  );
}
