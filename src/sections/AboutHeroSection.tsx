import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import meditationPeace from "/about1.jpg";

const AboutHeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={meditationPeace}
          alt="Meditación y paz interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/20 to-transparent" />
      </div>

      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 lg:px-8 pt-20 sm:pt-24 md:pt-32">
        <div className="max-w-2xl space-y-6 sm:space-y-8">
          <span className="inline-block px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white/90 font-body text-xs md:text-sm tracking-wider border border-white/20">
            Sanación Espiritual
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-white leading-tight">
            Un espacio seguro para<br />
            <span className="italic">tu crecimiento espiritual.</span>
          </h1>
          <p className="text-sm sm:text-base text-white/90 max-w-xl leading-relaxed">
            Acompañamos tu proceso de autodescubrimiento y fortalecimiento energético, respetando siempre tu libre albedrío y tu camino único.
          </p>
          <Button 
            variant="outline" 
            size="lg" 
            className="bg-white text-foreground hover:bg-white/90 border-0 rounded-full px-8 py-6 text-base font-medium"
            onClick={() => {
              const element = document.getElementById('quienes-somos');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }}
          >
            Descubre más
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default AboutHeroSection;

