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
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 max-w-4xl leading-tight">
          <span className="block text-white/80 text-2xl md:text-3xl font-light tracking-widest uppercase mb-4">Digital Marketing & Lead Generation</span>
          Strategie digitali <br className="hidden md:block"/>
          <span className="gradient-text">per aziende che hanno il coraggio</span> di crescere.
        </h1>
        
        <p className="text-lg md:text-2xl text-gray-300 mb-10 max-w-2xl font-light">
          Per aziende che fanno del coraggio una strategia.
        </p>
        
        <Button 
          size="lg" 
          onClick={scrollToContact}
          className="bg-white text-[#2d3748] hover:bg-gray-100 rounded-full px-8 py-6 text-lg font-bold shadow-[0_0_40px_rgba(255,0,122,0.3)] hover:shadow-[0_0_60px_rgba(255,0,122,0.5)] transition-all"
          data-testid="hero-cta"
        >
          Parliamo di Strategia
        </Button>
      </div>
    </section>
  );
}
