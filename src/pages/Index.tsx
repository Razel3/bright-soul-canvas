import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Eye, Leaf, Shield, Compass, Heart, Star, Sparkles, Gem, Sun, Moon, Zap } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import energyHealingHands from "@/assets/energy-healing-hands.jpg";
import sectionCelestialCta from "@/assets/section-celestial-cta.jpg";
import forestNature from "@/assets/forest-nature.jpg";
import heroMeditation from "@/assets/hero-meditation.jpg";
import heroHealing from "@/assets/hero-healing.jpg";
import whyChooseUs from "@/assets/why-choose-us.png";

const Index = () => {
  const services = [
    {
      icon: Eye,
      title: "Lectura Energética",
      description: "Comprensión profunda de tu estado energético actual y los mensajes de tu alma.",
    },
    {
      icon: Leaf,
      title: "Limpieza Energética",
      description: "Liberación de cargas, bloqueos y energías que no te pertenecen.",
    },
    {
      icon: Shield,
      title: "Protección Espiritual",
      description: "Fortalecimiento de tu campo energético y herramientas de autocuidado.",
    },
    {
      icon: Compass,
      title: "Alineación y Propósito",
      description: "Reconexión con tu esencia y dirección de vida con claridad.",
    },
  ];

  const benefitsLeft = [
    { icon: Heart, title: "Sanación Profunda", description: "Liberamos bloqueos energéticos que impiden tu bienestar" },
    { icon: Star, title: "Guía Personalizada", description: "Cada sesión se adapta a tus necesidades únicas" },
    { icon: Sparkles, title: "Energía Renovada", description: "Siente la transformación desde la primera sesión" },
  ];

  const benefitsRight = [
    { icon: Gem, title: "Espacio Seguro", description: "Un ambiente de confianza y respeto absoluto" },
    { icon: Sun, title: "Claridad Mental", description: "Encuentra respuestas a tus preguntas más profundas" },
    { icon: Moon, title: "Paz Interior", description: "Reconecta con tu esencia y propósito de vida" },
  ];

  const features = [
    "Guía Espiritual",
    "Espacio Seguro",
    "Sesiones Personalizadas",
    "Enfoque Holístico"
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section - Sección Principal */}
      <section className="relative min-h-screen flex items-center pt-20 bg-cream overflow-hidden">
        {/* Decorative botanical elements */}
        <div className="absolute bottom-0 left-0 w-64 h-64 opacity-20">
          <svg viewBox="0 0 200 200" fill="none" className="w-full h-full text-muted-foreground/30">
            <path d="M20 180 Q40 140, 30 100 Q20 60, 50 40" stroke="currentColor" strokeWidth="1" fill="none"/>
            <circle cx="50" cy="35" r="4" fill="currentColor"/>
            <circle cx="35" cy="50" r="3" fill="currentColor"/>
            <path d="M60 180 Q80 150, 70 120 Q60 90, 85 70" stroke="currentColor" strokeWidth="1" fill="none"/>
            <circle cx="85" cy="65" r="3" fill="currentColor"/>
          </svg>
        </div>
        <div className="absolute bottom-0 right-0 w-64 h-64 opacity-20 transform scale-x-[-1]">
          <svg viewBox="0 0 200 200" fill="none" className="w-full h-full text-muted-foreground/30">
            <path d="M20 180 Q40 140, 30 100 Q20 60, 50 40" stroke="currentColor" strokeWidth="1" fill="none"/>
            <circle cx="50" cy="35" r="4" fill="currentColor"/>
            <circle cx="35" cy="50" r="3" fill="currentColor"/>
            <path d="M60 180 Q80 150, 70 120 Q60 90, 85 70" stroke="currentColor" strokeWidth="1" fill="none"/>
            <circle cx="85" cy="65" r="3" fill="currentColor"/>
          </svg>
        </div>

        <div className="container relative z-10 mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            {/* Left Content */}
            <div className="space-y-8 animate-fade-up">
              <span className="text-primary font-body text-sm uppercase tracking-widest font-medium">
                Bienvenido a Inner Soul Bright
              </span>
              
              <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-medium text-foreground leading-tight">
                Sanación Espiritual, <span className="text-celestial">Meditación</span> y Autocuidado para una{" "}
                <span className="text-celestial">Vida Equilibrada</span>
              </h1>

              <div className="w-16 h-0.5 bg-muted-foreground/30" />

              <p className="text-lg text-muted-foreground leading-relaxed max-w-md">
                Acompañamiento espiritual y energético basado en la espiritualidad universal, con respeto por todas las creencias y caminos.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4">
                <Button variant="hero" size="lg" asChild className="rounded-full px-8">
                  <Link to="/servicios">
                    Reserva tu Consulta
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild className="rounded-full px-8 border-foreground/20 hover:bg-foreground/5">
                  <Link to="/sobre-nosotros">
                    Conoce Más
                  </Link>
                </Button>
              </div>

              {/* Features */}
              <div className="grid grid-cols-2 gap-x-8 gap-y-3 pt-4">
                {features.map((feature) => (
                  <div key={feature} className="flex items-center gap-2 text-muted-foreground">
                    <Zap className="w-4 h-4 text-celestial" />
                    <span className="text-sm font-body">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right - Image Collage */}
            <div className="relative h-[500px] lg:h-[600px] hidden md:block">
              {/* Top Image - Rounded arch - NATURALEZA */}
              <div className="absolute top-0 right-0 w-48 lg:w-56 h-64 lg:h-72 rounded-t-full overflow-hidden shadow-lg">
                <img
                  src={forestNature}
                  alt="Bosque místico con luz natural"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Center Image - Large oval - MEDITACIÓN */}
              <div className="absolute top-24 left-0 w-56 lg:w-64 h-80 lg:h-96 rounded-full overflow-hidden shadow-xl">
                <img
                  src={heroMeditation}
                  alt="Sesión de meditación"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Bottom Right Image - Rounded rectangle - SANACIÓN */}
              <div className="absolute bottom-0 right-8 w-44 lg:w-52 h-56 lg:h-64 rounded-3xl overflow-hidden shadow-lg">
                <img
                  src={heroHealing}
                  alt="Manos con energía sanadora"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Circular Badge - Con fondo blanco */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
                <div className="relative w-32 lg:w-40 h-32 lg:h-40">
                  {/* White background circle */}
                  <div className="absolute inset-0 rounded-full bg-white shadow-xl" />
                  {/* Rotating text */}
                  <svg className="w-full h-full animate-spin-slow relative z-10" viewBox="0 0 100 100">
                    <defs>
                      <path id="textCircle" d="M 50,50 m -35,0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0"/>
                    </defs>
                    <text className="text-[7px] fill-foreground/70 uppercase tracking-widest font-body">
                      <textPath href="#textCircle">
                        Luz • Alma • Espíritu • Energía • Sanación •
                      </textPath>
                    </text>
                  </svg>
                  {/* Center icon */}
                  <div className="absolute inset-0 flex items-center justify-center z-20">
                    <div className="w-14 lg:w-16 h-14 lg:h-16 rounded-full bg-celestial/10 flex items-center justify-center">
                      <Sparkles className="w-8 lg:w-10 h-8 lg:h-10 text-celestial" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiénes Somos */}
      <section className="py-24 bg-gradient-ethereal relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-celestial/5 blur-3xl" />
        <div className="container relative z-10 mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <span className="text-celestial font-body text-sm uppercase tracking-widest">
                  Quiénes Somos
                </span>
                <h2 className="font-heading text-4xl md:text-5xl font-light text-foreground">
                  Un espacio de <span className="text-gradient-dual font-medium">luz y claridad</span>
                </h2>
              </div>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                Inner Soul Bright es un espacio de acompañamiento espiritual y energético basado en la espiritualidad universal, con respeto por todas las creencias y caminos.
              </p>

              <div className="grid grid-cols-2 gap-4">
                {["Claridad mental", "Alivio energético", "Protección espiritual", "Propósito de vida"].map((item, index) => (
                  <div key={item} className="flex items-center gap-2 text-foreground">
                    <div className={`w-2 h-2 rounded-full ${index % 2 === 0 ? 'bg-primary' : 'bg-celestial'}`} />
                    <span className="font-body">{item}</span>
                  </div>
                ))}
              </div>

              <Button variant="outline" size="lg" asChild>
                <Link to="/sobre-nosotros">
                  Conoce Nuestra Historia
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden shadow-card">
                <img
                  src={energyHealingHands}
                  alt="Sanadora espiritual con energía luminosa dorada y azul"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-2xl bg-celestial/10 backdrop-blur-sm border border-celestial/20 flex items-center justify-center">
                <Sparkles className="w-12 h-12 text-celestial" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services - Estilo más claro */}
      <section className="py-24 bg-cream-dark relative overflow-hidden">
        <div className="container relative z-10 mx-auto px-4 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <span className="text-celestial font-body text-sm uppercase tracking-widest">
              Servicios
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-light text-foreground">
              Cómo podemos <span className="text-gradient-dual font-medium">acompañarte</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div
                key={service.title}
                className="group p-8 rounded-2xl bg-background border border-border hover:border-celestial/40 hover:shadow-lg transition-all duration-300"
              >
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-colors ${
                  index % 2 === 0 
                    ? 'bg-primary/10 group-hover:bg-primary/20' 
                    : 'bg-celestial/10 group-hover:bg-celestial/20'
                }`}>
                  <service.icon className={`w-7 h-7 ${index % 2 === 0 ? 'text-primary' : 'text-celestial'}`} />
                </div>
                <h3 className="font-heading text-xl font-medium text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {service.description}
                </p>
                <Link
                  to="/servicios"
                  className="inline-flex items-center gap-1 text-celestial text-sm font-medium hover:gap-2 transition-all"
                >
                  Ver más <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Por qué escogernos - Nueva sección */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <span className="text-celestial font-body text-sm uppercase tracking-widest">
              Tu Bienestar es Nuestra Prioridad
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-light text-foreground">
              ¿Por qué <span className="text-gradient-dual font-medium">escogernos</span>?
            </h2>
          </div>

          <div className="relative flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-0">
            {/* Left Benefits - Curved */}
            <div className="flex flex-col gap-6 lg:pr-8 lg:relative">
              {benefitsLeft.map((benefit, index) => (
                <div
                  key={benefit.title}
                  className={`flex items-center gap-4 p-5 rounded-2xl bg-cream border border-border max-w-xs transition-all hover:shadow-lg hover:border-celestial/30 ${
                    index === 0 ? 'lg:translate-x-8' : index === 2 ? 'lg:translate-x-8' : 'lg:translate-x-0'
                  }`}
                >
                  <div className="w-12 h-12 rounded-xl bg-celestial/10 flex items-center justify-center flex-shrink-0">
                    <benefit.icon className="w-6 h-6 text-celestial" />
                  </div>
                  <div>
                    <h4 className="font-heading text-lg font-medium text-foreground">{benefit.title}</h4>
                    <p className="text-sm text-muted-foreground">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Center Image */}
            <div className="relative lg:mx-8 flex-shrink-0">
              <div className="w-64 h-80 lg:w-80 lg:h-[400px] rounded-3xl overflow-hidden shadow-xl">
                <img
                  src={whyChooseUs}
                  alt="Meditación y bienestar"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              {/* Decorative glow */}
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-b from-celestial/10 via-primary/5 to-transparent -z-10 blur-2xl" />
            </div>

            {/* Right Benefits - Curved */}
            <div className="flex flex-col gap-6 lg:pl-8 lg:relative">
              {benefitsRight.map((benefit, index) => (
                <div
                  key={benefit.title}
                  className={`flex items-center gap-4 p-5 rounded-2xl bg-cream border border-border max-w-xs transition-all hover:shadow-lg hover:border-celestial/30 ${
                    index === 0 ? 'lg:-translate-x-8' : index === 2 ? 'lg:-translate-x-8' : 'lg:-translate-x-0'
                  }`}
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <benefit.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-heading text-lg font-medium text-foreground">{benefit.title}</h4>
                    <p className="text-sm text-muted-foreground">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Nuestra Filosofía */}
      <section className="py-24 bg-cream-dark">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <span className="text-primary font-body text-sm uppercase tracking-widest">
              Nuestra Filosofía
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-light text-foreground">
              Espiritualidad <span className="italic text-celestial">práctica</span>
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              La espiritualidad no es escapar de la realidad, sino comprenderla con mayor profundidad. Trabajamos con conciencia, energía y decisiones conscientes — sin promesas vacías ni dramatismo.
            </p>
            <blockquote className="relative py-8 px-12 bg-background rounded-2xl shadow-soft border border-celestial/10">
              <div className="absolute top-4 left-6 text-6xl text-celestial/20 font-heading">"</div>
              <p className="font-heading text-2xl md:text-3xl text-foreground italic relative z-10">
                Trabajo desde la luz, la calma y la responsabilidad.
              </p>
            </blockquote>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={sectionCelestialCta}
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/65 to-black/75" />
        </div>
        <div className="container relative z-10 mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="font-heading text-4xl md:text-5xl font-light text-white">
              ¿Sientes que es momento de comprender lo que estás viviendo?
            </h2>
            <p className="text-xl text-white/80">
              Si buscas fortalecer tu camino con claridad y protección, este es un espacio seguro para hacerlo.
            </p>
            <Button variant="hero" size="xl" asChild>
              <Link to="/servicios">
                Reserva tu Consulta
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
