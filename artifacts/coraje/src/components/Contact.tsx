import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground tracking-tight" data-testid="contact-title">
              Hai il coraggio di crescere? <br />
              <span className="gradient-text">Facciamo due chiacchiere.</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-10 max-w-md leading-relaxed">
              Compila il modulo e verrai ricontattato per un <strong className="text-foreground font-semibold">test di coraggio</strong>: una chiamata strategica in cui analizzeremo il tuo processo di acquisizione e capiremo, senza filtri, se ha senso crescere insieme.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                  JE
                </div>
                <div>
                  <h4 className="font-bold text-foreground">Jessica</h4>
                  <p className="text-sm text-muted-foreground">Digital Marketing Strategist & Lead Generation Expert</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-card border border-border rounded-3xl p-8 shadow-lg">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()} data-testid="contact-form">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="nome">Nome</Label>
                  <Input id="nome" placeholder="Mario" className="bg-background" data-testid="input-nome" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cognome">Cognome</Label>
                  <Input id="cognome" placeholder="Rossi" className="bg-background" data-testid="input-cognome" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="azienda">Azienda</Label>
                <Input id="azienda" placeholder="Acme Srl" className="bg-background" data-testid="input-azienda" />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email">Email Professionale</Label>
                <Input id="email" type="email" placeholder="mario@acme.it" className="bg-background" />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="messaggio">Come possiamo aiutarti?</Label>
                <Textarea 
                  id="messaggio" 
                  placeholder="Raccontaci i tuoi obiettivi e le sfide attuali..." 
                  className="min-h-[120px] bg-background" 
                />
              </div>
              
              <Button type="submit" className="w-full bg-gradient-brand text-white font-bold text-lg py-6 rounded-xl hover:opacity-90 transition-opacity shadow-md" data-testid="contact-submit">
                Invia Richiesta
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
