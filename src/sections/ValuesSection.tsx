import { Quote } from "lucide-react";

const ValuesSection = () => {
  const values = [
    { image: "/about/loto.png", title: "Caridad", description: "Servicio desde el amor y la compasión genuina." },
    { image: "/about/chakras.png", title: "Elevación Moral", description: "Compromiso con el crecimiento espiritual y ético." },
    { image: "/about/chakra.png", title: "Causa y Efecto", description: "Comprensión de la ley universal de acción y consecuencia." },
    { image: "/about/lampara.png", title: "Discernimiento", description: "Claridad para distinguir lo que nos eleva de lo que nos limita." },
    { image: "/about/loto.png", title: "Libre Albedrío", description: "Respeto absoluto por tu capacidad de decidir." },
  ];

  return (
    <section className="py-20 bg-cream-dark">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <span className="text-primary font-body text-sm uppercase tracking-widest">
            Inspiración y Valores
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-light text-foreground">
            Lo que nos <span className="italic">guía</span>
          </h2>
          <p className="text-base text-muted-foreground max-w-2xl mx-auto">
            Nuestro trabajo se inspira en principios universales de espiritualidad ética, responsable y centrada en el crecimiento del ser.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {values.map((value, index) => (
            <div
              key={value.title}
              className="p-6 rounded-2xl bg-background border border-border hover:border-celestial/30 hover:shadow-card transition-all text-center"
            >
              <div className={`w-20 h-20 rounded-xl flex items-center justify-center mx-auto mb-4 ${
                index % 2 === 0 ? 'bg-primary/50' : 'bg-celestial/50'
              }`}>
                <img
                  src={value.image}
                  alt={value.title}
                  className="w-full h-full object-contain p-2"
                />
              </div>
              <h3 className="font-heading text-xl font-medium text-foreground mb-2">
                {value.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {value.description}
              </p>
            </div>
          ))}
        </div>

        <blockquote className="relative mt-16 max-w-3xl mx-auto text-center py-8 px-12 border border-celestial/40">
          <Quote className="absolute -top-3 left-4 w-8 h-8 text-celestial opacity-60" />
          <Quote className="absolute -bottom-3 right-4 w-8 h-8 text-celestial rotate-180 opacity-60" />
          <p className="font-heading text-base text-celestial italic relative z-10">
            Fuera de la caridad no hay salvación. La práctica del bien es el camino seguro hacia la elevación del espíritu.
          </p>
          <footer className="mt-4 text-muted-foreground relative z-10">
            — Inspirado en la filosofía espírita
          </footer>
        </blockquote>
      </div>
    </section>
  );
};

export default ValuesSection;

