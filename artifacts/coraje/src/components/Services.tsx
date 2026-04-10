import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, ArrowRight } from "lucide-react";

const b2bServices = [
  {
    id: "lead-gen",
    title: "Lead Generation",
    tagline: "Per aziende che non aspettano i clienti: li attraggono.",
    description: "Progettazione di strategie di lead generation pensate per generare opportunità reali, in target e pronte per essere lavorate dal team commerciale.",
    items: [
      "Acquisizione: Definizione del target, creazione e ottimizzazione funnel, strategie inbound/outbound",
      "Qualificazione dei lead (MQL/SQL) e monitoraggio performance",
      "Demand Generation & Nurturing: Lead magnet B2B, strategie eventi & webinar",
      "Social selling (LinkedIn) e lead scoring"
    ]
  },
  {
    id: "s-marketing",
    title: "S-Marketing (Sales + Marketing)",
    tagline: "Marketing e vendite, finalmente dalla stessa parte.",
    description: "Allineamento marketing e sales per eliminare dispersioni, incomprensioni e lead inutili. Un sistema in cui ogni attività di marketing supporta concretamente il processo commerciale.",
    items: [
      "Allineamento obiettivi marketing & sales",
      "Definizione funnel condiviso e processi di handover",
      "Ottimizzazione dei flussi tra team",
      "KPI comuni e misurazione delle performance"
    ]
  },
  {
    id: "automation",
    title: "Marketing Automation",
    tagline: "Trasforma il tuo CRM in un motore di crescita.",
    description: "Progettazione di sistemi di automazione per tracciare, nutrire e convertire i contatti in modo intelligente.",
    items: [
      "Setup e ottimizzazione CRM",
      "Creazione workflow automatizzati",
      "Lead nurturing e segmentazione avanzata",
      "Analisi dati e ottimizzazione delle conversioni"
    ]
  },
  {
    id: "advertising",
    title: "Performance Marketing",
    tagline: "Investimenti pubblicitari che generano risultati.",
    description: "Campagne advertising orientate alla lead generation e al ROI.",
    items: [
      "Strategia advertising (Meta, Google, LinkedIn)",
      "Creazione e gestione campagne e targeting avanzato",
      "Ottimizzazione continua (CPC, CPL, ROI)",
      "Reporting chiaro e orientato al business"
    ]
  },
  {
    id: "outbound",
    title: "Outbound & Cold Calls",
    tagline: "Per aziende che hanno il coraggio di andare a prendere i clienti.",
    description: "Costruzione di strategie outbound efficaci, dove il contatto diretto diventa un'opportunità. Dalla lista in excel alla presa di un appuntamento.",
    items: [
      "Definizione target e liste qualificate",
      "Script e framework di contatto",
      "Strategie multicanale (call, email, LinkedIn)",
      "Supporto alla conversione e follow-up"
    ]
  },
  {
    id: "web",
    title: "Siti Web & Landing Page",
    tagline: "Non solo belli: progettati per convertire.",
    description: "Siti e landing page pensati per trasformare il traffico in contatti. Ogni elemento guida l'utente verso l'azione.",
    items: [
      "Struttura UX/UI orientata alla conversione",
      "Copywriting strategico",
      "Ottimizzazione performance e CRO",
      "Integrazione con CRM e strumenti marketing"
    ]
  }
];

export function Services() {
  return (
    <section id="services" aria-label="Servizi di Digital Marketing B2B offerti da CORAJE" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-foreground tracking-tight" data-testid="services-title">
            I Servizi
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Per aziende che hanno il coraggio nel DNA.
          </p>
        </div>

        <Tabs defaultValue="b2b" className="w-full">
          <div className="flex justify-center mb-12">
            <TabsList className="grid w-full max-w-sm md:max-w-md grid-cols-2 p-1 bg-muted rounded-full">
              <TabsTrigger value="b2b" className="rounded-full data-[state=active]:bg-background data-[state=active]:shadow-sm data-[state=active]:text-primary font-medium text-sm md:text-base" data-testid="tab-b2b">B2B — Aziende</TabsTrigger>
              <TabsTrigger value="b2c" className="rounded-full data-[state=active]:bg-background data-[state=active]:shadow-sm font-medium text-sm md:text-base" data-testid="tab-b2c">B2C — Attività locali</TabsTrigger>
            </TabsList>
          </div>
          
          <TabsContent value="b2b" className="mt-0">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {b2bServices.map((service) => (
                <Card key={service.id} className="border-border hover:border-primary/50 transition-colors shadow-sm hover:shadow-md bg-card group/card" data-testid={`service-card-${service.id}`}>
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-xl font-bold">{service.title}</CardTitle>
                      <a
                        href="#contact"
                        className="shrink-0 inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 hover:bg-primary text-primary hover:text-white transition-all duration-200 group-hover/card:bg-primary group-hover/card:text-white mt-0.5"
                        aria-label="Parliamone"
                        title="Parliamone"
                      >
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/card:translate-x-0.5" />
                      </a>
                    </div>
                    <CardDescription className="text-primary font-medium italic mt-2">{service.tagline}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-6 line-clamp-3">{service.description}</p>
                    <ul className="space-y-3">
                      {service.items.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-foreground/80">
                          <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="b2c" className="mt-0">
            {/* B2C hero banner */}
            <div className="relative rounded-2xl md:rounded-3xl overflow-hidden mb-8 border border-border bg-card">
              <div className="absolute inset-0 opacity-5 bg-gradient-to-br from-[#FF007A] via-transparent to-[#9D00FF]" />
              <div className="relative px-6 md:px-10 py-7 md:py-9 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div>
                  <p className="text-primary font-semibold uppercase tracking-widest text-xs mb-2">Il metodo Artigiano Digitale</p>
                  <h3 className="text-foreground text-2xl md:text-3xl font-bold mb-2 leading-snug">
                    Il tuo sito. Prima lo vedi,<br className="hidden md:block" /> poi decidi.
                  </h3>
                  <p className="text-muted-foreground text-base max-w-xl">
                    Per ristoranti, parrucchieri, dentisti, palestre e artigiani che vogliono crescere online senza brutte sorprese: realizziamo una <strong className="text-foreground">preview gratuita e reale del tuo futuro sito in 24h</strong>, senza acconto, senza impegno.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 shrink-0">
                  {["24h Preview", "0€ Anticipo", "Nessun Impegno"].map((badge) => (
                    <span key={badge} className="inline-flex items-center gap-1.5 text-xs font-semibold bg-primary/10 text-primary border border-primary/20 rounded-full px-3 py-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* B2C service cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {[
                {
                  id: "preview",
                  title: "Sito Web con Preview Gratuita",
                  tagline: "Prima lo vedi, poi decidi. Senza rischi.",
                  description: "Realizziamo una bozza reale e navigabile del tuo sito in 24 ore. Nessun acconto, nessun impegno. Solo quando sei convinto, andiamo online.",
                  items: [
                    "Preview gratuita e personalizzata in 24–48h",
                    "Link privato per navigare il sito prima del lancio",
                    "Progettazione UX/UI su misura per la tua attività",
                    "Nessun costo anticipato: paghi solo se ti piace"
                  ]
                },
                {
                  id: "visibilita",
                  title: "Visibilità su Google",
                  tagline: "Se non sei su Google, non esisti.",
                  description: "Un sito professionale è il biglietto da visita digitale della tua attività. Lo ottimizziamo per essere trovati dai clienti locali che cercano esattamente quello che offri.",
                  items: [
                    "SEO locale per comparire nelle ricerche di zona",
                    "Google Business Profile configurato e ottimizzato",
                    "Sito veloce e ottimizzato per smartphone",
                    "Struttura pensata per convertire i visitatori in clienti"
                  ]
                },
                {
                  id: "prenotazioni",
                  title: "Prenotazioni & Contatti Online",
                  tagline: "I tuoi clienti prenotano, tu lavori.",
                  description: "Integriamo sistemi di prenotazione, form di contatto e chat WhatsApp direttamente nel sito, così non perdi nessuna opportunità.",
                  items: [
                    "Sistema di prenotazione online integrato",
                    "Form di contatto e richiesta preventivo",
                    "Collegamento diretto WhatsApp Business",
                    "Gestione orari, menu e servizi sempre aggiornati"
                  ]
                },
                {
                  id: "social",
                  title: "Presenza Social Locale",
                  tagline: "I social sono importanti, ma non sono tuoi.",
                  description: "Ti aiutiamo a usare i social come leva per portare traffico al sito — la tua casa digitale — senza dipendere dagli algoritmi.",
                  items: [
                    "Strategia Instagram e Facebook per attività locali",
                    "Contenuti che mostrano il vero valore del tuo lavoro",
                    "Campagne sponsorizzate geolocalizzate",
                    "Integrazione social nel sito per coerenza del brand"
                  ]
                },
                {
                  id: "restyling",
                  title: "Restyling Sito Esistente",
                  tagline: "Un sito datato allontana i clienti.",
                  description: "Se hai già un sito ma non ti rappresenta o non converte, lo modernizziamo mantenendo la tua identità e migliorando tutto quello che non funziona.",
                  items: [
                    "Analisi del sito attuale e dei competitor",
                    "Redesign moderno e mobile-first",
                    "Ottimizzazione velocità e performance",
                    "Aggiornamento contenuti e testi strategici"
                  ]
                },
                {
                  id: "settori",
                  title: "Settori Supportati",
                  tagline: "Il metodo si adatta ad ogni realtà locale.",
                  description: "Lavoriamo con attività locali di ogni tipo, portando lo stesso approccio artigianale e orientato ai risultati in ogni settore.",
                  items: [
                    "Ristoranti, bar e attività ristorative",
                    "Parrucchieri, barberie e centri estetici",
                    "Dentisti, medici e professionisti sanitari",
                    "Palestre, studi pilates e centri sportivi"
                  ]
                }
              ].map((service) => (
                <Card key={service.id} className="border-border hover:border-primary/50 transition-colors shadow-sm hover:shadow-md bg-card group/card" data-testid={`service-card-b2c-${service.id}`}>
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-xl font-bold">{service.title}</CardTitle>
                      <a
                        href="#contact"
                        className="shrink-0 inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 hover:bg-primary text-primary hover:text-white transition-all duration-200 group-hover/card:bg-primary group-hover/card:text-white mt-0.5"
                        aria-label="Parliamone"
                        title="Parliamone"
                      >
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/card:translate-x-0.5" />
                      </a>
                    </div>
                    <CardDescription className="text-primary font-medium italic mt-2">{service.tagline}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-6 line-clamp-3">{service.description}</p>
                    <ul className="space-y-3">
                      {service.items.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-foreground/80">
                          <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Come funziona strip */}
            <div className="rounded-2xl border border-border bg-card px-6 md:px-10 py-7">
              <p className="text-primary font-semibold uppercase tracking-widest text-xs mb-5 text-center">Il processo in 4 passi</p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { num: "01", title: "Contatto rapido", desc: "Compila il form o scrivici su WhatsApp. Bastano poche info sulla tua attività." },
                  { num: "02", title: "Analisi & Design", desc: "Studiamo il tuo settore e i competitor per creare una struttura che converte." },
                  { num: "03", title: "Preview in 24h", desc: "Ricevi un link per navigare la tua futura casa digitale. Senza impegno." },
                  { num: "04", title: "Messa online", desc: "Se ti piace, lanciamo il sito. Altrimenti, nessun problema — amici come prima." },
                ].map((step) => (
                  <div key={step.num} className="flex gap-3">
                    <span className="text-2xl font-black gradient-text shrink-0 leading-none">{step.num}</span>
                    <div>
                      <p className="font-semibold text-foreground text-sm mb-1">{step.title}</p>
                      <p className="text-muted-foreground text-xs leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
