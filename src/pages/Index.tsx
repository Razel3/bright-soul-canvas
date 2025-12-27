import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Eye, Leaf, Shield, Compass, Heart, Lock, Users } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import forestLight from "@/assets/forest-light.jpg";
import energyHealingHands from "@/assets/energy-healing-hands.jpg";
import sectionForestDark from "@/assets/section-forest-dark.jpg";
import sectionCelestialCta from "@/assets/section-celestial-cta.jpg";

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
    { icon: Sparkles, text: "Enfoque de autonomía" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src={forestLight}
            alt="Bosque sereno con luz dorada filtrándose entre los árboles"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/50 to-background" />
        </div>

        {/* Floating Orbs */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-primary/10 blur-3xl animate-pulse-soft" />
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 rounded-full bg-celestial/20 blur-3xl animate-pulse-soft" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/3 right-1/3 w-32 h-32 rounded-full bg-celestial/10 blur-2xl animate-pulse-soft" style={{ animationDelay: '1s' }} />

        <div className="container relative z-10 mx-auto px-4 lg:px-8 py-20">
          <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cream-dark/80 backdrop-blur-sm border border-celestial/20">
              <Sparkles className="w-4 h-4 text-celestial" />
              <span className="text-sm text-muted-foreground font-body">
                Spiritual Medium • Consultant • Energy Healer
              </span>
            </div>

            {/* Main Title */}
            <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-light text-foreground leading-tight">
              Inner Soul
              <span className="block text-gradient-dual font-medium">Bright</span>
            </h1>

            {/* Subtitle */}
            <p className="font-heading text-xl md:text-2xl text-muted-foreground italic">
              Espiritualidad universal • limpieza energética • propósito del alma
            </p>

            {/* Description */}
            <p className="max-w-2xl mx-auto text-lg text-foreground/80 leading-relaxed">
              Acompañamiento espiritual, limpieza energética y guía del alma para volver a tu centro con claridad, paz y protección.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button variant="hero" size="xl" asChild>
                <Link to="/servicios">
                  Reserva tu Consulta
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button variant="ethereal" size="xl" asChild>
                <Link to="/servicios">
                  Explora Cómo Trabajo
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
          <div className="w-6 h-10 rounded-full border-2 border-celestial/30 flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-celestial/50 rounded-full animate-pulse" />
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

      {/* Services Preview - IMAGE WITH OVERLAY */}
      <section className="py-24 relative overflow-hidden">
        {/* Background Image with Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={sectionForestDark}
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/80 to-background/90" />
        </div>
        <div className="container relative z-10 mx-auto px-4 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <span className="text-primary font-body text-sm uppercase tracking-widest">
              Servicios
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-light text-dark-text">
              Cómo podemos <span className="text-gradient-dual font-medium">acompañarte</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div
                key={service.title}
                className="group p-8 rounded-2xl bg-dark-card border border-dark-muted/20 hover:border-primary/40 hover:shadow-dark transition-all duration-300"
              >
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-colors ${
                  index % 2 === 0 
                    ? 'bg-primary/20 group-hover:bg-primary/30' 
                    : 'bg-celestial/20 group-hover:bg-celestial/30'
                }`}>
                  <service.icon className={`w-7 h-7 ${index % 2 === 0 ? 'text-primary' : 'text-celestial'}`} />
                </div>
                <h3 className="font-heading text-xl font-medium text-dark-text mb-3">
                  {service.title}
                </h3>
                <p className="text-dark-muted text-sm leading-relaxed mb-4">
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

      {/* CTA Section - IMAGE WITH OVERLAY */}
      <section className="py-24 relative overflow-hidden">
        {/* Background Image with Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={sectionCelestialCta}
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/85 via-background/75 to-background/85" />
        </div>
        <div className="container relative z-10 mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="font-heading text-4xl md:text-5xl font-light text-foreground">
              ¿Sientes que es momento de comprender lo que estás viviendo?
            </h2>
            <p className="text-xl text-muted-foreground">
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
