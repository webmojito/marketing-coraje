import { Button } from "@/components/ui/button";

export function Hero() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-[100dvh] pt-20 flex items-center bg-[#2d3748] relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-gradient-to-br from-[#FF007A] to-[#FF5E00] blur-[120px]" />
        <div className="absolute -bottom-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-gradient-to-tr from-[#9D00FF] to-[#FF007A] blur-[120px]" />
      </div>
      
      <div className="container mx-auto px-4 z-10 flex flex-col items-center text-center text-white">
        <div className="mb-6 flex flex-col items-center gap-3">
          <img
            src="/jessica.png"
            alt="Jessica Roccia"
            className="w-20 h-20 rounded-full object-cover object-top ring-2 ring-primary/60 shadow-[0_0_30px_rgba(255,0,122,0.3)]"
          />
          <p className="text-white/80 text-base font-light tracking-wide">Jessica Roccia &mdash; Digital Marketing Strategist & Lead Generation Expert</p>
        </div>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 max-w-4xl leading-tight">
          <span className="block text-white/80 text-2xl md:text-3xl font-light tracking-widest uppercase mb-4">Digital Marketing & Lead Generation</span>
          Strategie digitali <br className="hidden md:block"/>
          <span className="gradient-text">per aziende che hanno il coraggio</span> di crescere.
        </h1>
        
        <div className="mt-10">
          <Button 
            size="lg" 
            onClick={scrollToContact}
            className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-6 text-lg font-bold shadow-[0_0_40px_rgba(255,0,122,0.4)] hover:shadow-[0_0_60px_rgba(255,0,122,0.6)] transition-all"
            data-testid="hero-cta"
          >
            Parliamo di Strategia
          </Button>
        </div>
      </div>
    </section>
  );
}
