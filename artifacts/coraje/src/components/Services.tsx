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
  }
];

export function Services() {
  return (
    <section id="services" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-foreground tracking-tight" data-testid="services-title">
            I <span className="gradient-text">Servizi</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Per aziende che hanno il coraggio nel DNA.
          </p>
        </div>

        <Tabs defaultValue="b2b" className="w-full">
          <div className="flex justify-center mb-12">
            <TabsList className="grid w-full max-w-md grid-cols-2 p-1 bg-muted rounded-full">
              <TabsTrigger value="b2b" className="rounded-full data-[state=active]:bg-background data-[state=active]:shadow-sm data-[state=active]:text-primary font-medium" data-testid="tab-b2b">B2B — Aziende</TabsTrigger>
              <TabsTrigger value="b2c" className="rounded-full data-[state=active]:bg-background data-[state=active]:shadow-sm font-medium" data-testid="tab-b2c">B2C — Attività Locali</TabsTrigger>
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
                    <div className="mt-6 pt-4 border-t border-border">
                      <a
                        href="#contact"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-3 transition-all duration-200 group"
                      >
                        Parliamone
                        <ArrowRight className="w-4 h-4 text-primary transition-transform duration-200 group-hover:translate-x-1" />
                      </a>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="b2c" className="mt-0">
            <div className="min-h-[400px] flex items-center justify-center border-2 border-dashed border-border rounded-3xl bg-muted/20">
              <div className="text-center max-w-lg px-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl">🚧</span>
                </div>
                <h3 className="text-2xl font-bold mb-4">Coming Soon</h3>
                <p className="text-muted-foreground text-lg">
                  Stiamo costruendo qualcosa di speciale per le attività locali. Torna presto.
                </p>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
