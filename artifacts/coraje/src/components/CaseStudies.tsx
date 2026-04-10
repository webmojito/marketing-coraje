
export function CaseStudies() {
  return (
    <section id="cases" className="py-24 bg-[#2d3748] text-white relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] rounded-full bg-gradient-brand blur-[100px]" />
      </div>
      
      <div className="container mx-auto px-4 text-center relative z-10 max-w-3xl">
        <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight" data-testid="cases-title">
          Casi <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-500">Studio</span>
        </h2>
        <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl p-12 md:p-16 mt-12 shadow-2xl">
          <p className="text-xl md:text-2xl font-light text-gray-200 leading-relaxed">
            "I nostri casi studio arriveranno presto. Stiamo raccogliendo i risultati per mostrarti cosa significa lavorare con coraggio."
          </p>
        </div>
      </div>
    </section>
  );
}
