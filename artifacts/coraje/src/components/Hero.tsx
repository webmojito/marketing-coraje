import { Button } from "@/components/ui/button";

export function Hero() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-[100dvh] pt-20 flex items-center bg-[#2d3748] relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-25">
        <div className="hero-blob absolute -top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-gradient-to-br from-[#FF007A] to-[#FF5E00] blur-[120px]" />
        <div className="hero-blob absolute -bottom-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-gradient-to-tr from-[#9D00FF] to-[#FF007A] blur-[120px]" style={{ animationDelay: '4s' }} />
      </div>

      <div className="container mx-auto px-4 z-10 flex flex-col items-center text-center text-white">

        <div
          className="hero-fade-up mb-3"
          style={{ animationDelay: '0.1s' }}
        >
          <span className="text-white/60 text-sm md:text-base font-light tracking-[0.2em] uppercase">
            Digital Marketing & Lead Generation
          </span>
        </div>

        <h1
          className="hero-fade-up text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-4 max-w-4xl leading-tight"
          style={{ animationDelay: '0.3s' }}
        >
          Strategie digitali{" "}
          <br className="hidden md:block" />
          <span className="gradient-text-shimmer">
            per aziende che hanno il coraggio
          </span>{" "}
          di crescere.
        </h1>

        <div
          className="hero-fade-up mt-10"
          style={{ animationDelay: '0.65s' }}
        >
          <Button
            size="lg"
            onClick={scrollToContact}
            className="hero-glow-btn bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-6 text-lg font-bold transition-colors"
            data-testid="hero-cta"
          >
            Parliamo di Strategia
          </Button>
        </div>

      </div>
    </section>
  );
}
