import { Heart } from "lucide-react";
import healerPortrait from "/about2.jpg";

const WhoWeAreSection = () => {
  return (
    <section id="quienes-somos" className="py-20 bg-background scroll-mt-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <span className="text-celestial font-body text-sm uppercase tracking-widest">
                Quiénes Somos
              </span>
              <h2 className="font-heading text-4xl md:text-5xl font-light text-foreground">
                Inner Soul <span className="text-gradient-dual font-medium">Bright</span>
              </h2>
            </div>
            
            <div className="space-y-4 text-base text-muted-foreground leading-relaxed">
              <p>
                Inner Soul Bright nace de la convicción de que cada ser humano tiene derecho a comprender su realidad espiritual y energética sin miedo, sin manipulación y sin dependencia.
              </p>
              <p>
                Nuestro objetivo es acompañarte en tu proceso de autodescubrimiento, limpieza y fortalecimiento espiritual, respetando siempre tu libre albedrío y tu camino único.
              </p>
              <p>
                Creemos en una espiritualidad práctica, aplicable a la vida cotidiana, que te ayude a tomar mejores decisiones, establecer límites sanos y vivir con mayor claridad y propósito.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-3xl overflow-hidden shadow-card">
              <img
                src={healerPortrait}
                alt="Mujer en meditación con energía espiritual"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-2xl bg-celestial/20 backdrop-blur-sm border border-celestial/30 flex items-center justify-center">
              <Heart className="w-12 h-12 text-celestial-dark" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAreSection;

