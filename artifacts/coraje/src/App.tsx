import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Story } from './components/Story';
import { Services } from './components/Services';
import { CaseStudies } from './components/CaseStudies';
import { Contact } from './components/Contact';
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

function App() {
  return (
    <TooltipProvider>
      <div className="min-h-screen bg-background font-sans text-foreground selection:bg-primary/20 selection:text-primary">
        <Navbar />
        <main>
          <Hero />
          <Story />
          <Services />
          <CaseStudies />
          <Contact />
        </main>
        
        <footer className="bg-[#2d3748] text-gray-400 py-12 border-t border-white/10">
          <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2 grayscale brightness-200 opacity-50">
              <img src="/coraje-logo.png" alt="CORAJE" className="h-6" />
            </div>
            <p className="text-sm">
              &copy; {new Date().getFullYear()} CORAJE. Tutti i diritti riservati.
            </p>
          </div>
        </footer>
      </div>
      <Toaster />
    </TooltipProvider>
  );
}

export default App;
