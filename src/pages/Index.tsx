import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Eye, Leaf, Shield, Compass, Heart, Lock, Users, Check, Sparkles } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import energyHealingHands from "@/assets/energy-healing-hands.jpg";
import sectionForestDark from "@/assets/section-forest-dark.jpg";
import sectionCelestialCta from "@/assets/section-celestial-cta.jpg";
import forestLight from "@/assets/forest-light.jpg";
import meditationPeace from "@/assets/meditation-peace.jpg";
import healingSession from "@/assets/healing-session.jpg";
import logoPlaceholder from "@/assets/logo-placeholder.svg";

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

  const values = [
    { icon: Lock, text: "Confidencialidad total" },
    { icon: Heart, text: "Consentimiento y respeto" },
    { icon: Users, text: "No sustituye medicina o psicología" },
    { icon: Check, text: "Enfoque de autonomía" },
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

      {/* Hero Section - Inspired by reference */}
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
                Sanación Espiritual, Meditación y{" "}
                <span className="inline-flex items-center gap-2">
                  <img src={logoPlaceholder} alt="" className="w-10 h-10 md:w-12 md:h-12 inline-block" />
                </span>{" "}
                Autocuidado para una Vida Equilibrada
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
                    <Check className="w-4 h-4 text-primary" />
                    <span className="text-sm font-body">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right - Image Collage */}
            <div className="relative h-[500px] lg:h-[600px] hidden md:block">
              {/* Top Image - Rounded arch */}
              <div className="absolute top-0 right-0 w-48 lg:w-56 h-64 lg:h-72 rounded-t-full overflow-hidden shadow-lg">
                <img
                  src={forestLight}
                  alt="Meditación en la naturaleza"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Center Image - Large oval */}
              <div className="absolute top-24 left-0 w-56 lg:w-64 h-80 lg:h-96 rounded-full overflow-hidden shadow-xl">
                <img
                  src={meditationPeace}
                  alt="Sesión de meditación"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Bottom Right Image - Rounded rectangle */}
              <div className="absolute bottom-0 right-8 w-44 lg:w-52 h-56 lg:h-64 rounded-3xl overflow-hidden shadow-lg">
                <img
                  src={healingSession}
                  alt="Sesión de sanación"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Circular Badge */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
                <div className="relative w-32 lg:w-40 h-32 lg:h-40">
                  {/* Rotating text */}
                  <svg className="w-full h-full animate-spin-slow" viewBox="0 0 100 100">
                    <defs>
                      <path id="textCircle" d="M 50,50 m -35,0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0"/>
                    </defs>
                    <text className="text-[7px] fill-foreground/70 uppercase tracking-widest font-body">
                      <textPath href="#textCircle">
                        Luz • Alma • Espíritu • Energía • Sanación •
                      </textPath>
                    </text>
                  </svg>
                  {/* Center logo */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 lg:w-20 h-16 lg:h-20 rounded-full bg-cream flex items-center justify-center shadow-md border border-primary/20">
                      <img src={logoPlaceholder} alt="" className="w-12 lg:w-14 h-12 lg:h-14" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What is Inner Soul Bright */}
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

      {/* Spirituality Message */}
      <section className="py-24 bg-cream-dark">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <span className="text-primary font-body text-sm uppercase tracking-widest">
              Nuestra Filosofía
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-light text-foreground">
              Espiritualidad <span className="italic">práctica</span>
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

      {/* Services Preview - IMAGE WITH DARK OVERLAY */}
      <section className="py-24 relative overflow-hidden">
        {/* Background Image with Dark Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={sectionForestDark}
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black/80" />
        </div>
        <div className="container relative z-10 mx-auto px-4 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <span className="text-primary font-body text-sm uppercase tracking-widest">
              Servicios
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-light text-white">
              Cómo podemos <span className="text-gradient-dual font-medium">acompañarte</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div
                key={service.title}
                className="group p-8 rounded-2xl bg-black/40 backdrop-blur-sm border border-white/10 hover:border-primary/40 hover:bg-black/50 transition-all duration-300"
              >
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-colors ${
                  index % 2 === 0 
                    ? 'bg-primary/20 group-hover:bg-primary/30' 
                    : 'bg-celestial/20 group-hover:bg-celestial/30'
                }`}>
                  <service.icon className={`w-7 h-7 ${index % 2 === 0 ? 'text-primary' : 'text-celestial'}`} />
                </div>
                <h3 className="font-heading text-xl font-medium text-white mb-3">
                  {service.title}
                </h3>
                <p className="text-white/70 text-sm leading-relaxed mb-4">
                  {service.description}
                </p>
                <Link
                  to="/servicios"
                  className="inline-flex items-center gap-1 text-primary text-sm font-medium hover:gap-2 transition-all"
                >
                  Ver más <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ethics & Trust */}
      <section className="py-24 bg-celestial-light/20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center space-y-4 mb-12">
              <span className="text-celestial-dark font-body text-sm uppercase tracking-widest">
                Ética y Confianza
              </span>
              <h2 className="font-heading text-4xl md:text-5xl font-light text-foreground">
                Un espacio <span className="italic">seguro</span>
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {values.map((value, index) => (
                <div
                  key={value.text}
                  className="flex items-center gap-4 p-6 rounded-xl bg-background border border-border"
                >
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    index % 2 === 0 ? 'bg-celestial/20' : 'bg-gold/20'
                  }`}>
                    <value.icon className={`w-6 h-6 ${index % 2 === 0 ? 'text-celestial-dark' : 'text-gold-dark'}`} />
                  </div>
                  <span className="font-body text-foreground">{value.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - IMAGE WITH DARK OVERLAY */}
      <section className="py-24 relative overflow-hidden">
        {/* Background Image with Dark Gradient Overlay */}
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
