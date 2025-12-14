import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Eye, Leaf, Shield, Compass, Heart, Lock, Users } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import heroImage from "@/assets/hero-light.jpg";
import energyOrb from "@/assets/energy-orb.jpg";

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
            src={heroImage}
            alt="Luz dorada etérea representando sanación espiritual"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/20 to-background" />
        </div>

        {/* Floating Orbs */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-primary/10 blur-3xl animate-pulse-soft" />
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 rounded-full bg-sage/20 blur-3xl animate-pulse-soft" style={{ animationDelay: '2s' }} />

        <div className="container relative z-10 mx-auto px-4 lg:px-8 py-20">
          <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cream-dark/80 backdrop-blur-sm border border-gold/20">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm text-muted-foreground font-body">
                Spiritual Medium • Consultant • Energy Healer
              </span>
            </div>

            {/* Main Title */}
            <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-light text-foreground leading-tight">
              Inner Soul
              <span className="block text-gradient-gold font-medium">Bright</span>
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
                <Link to="/sobre-nosotros#contacto">
                  Reserva tu Consulta
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button variant="ethereal" size="xl" asChild>
                <Link to="/servicios">
                  Explora Cómo Trabajamos
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
          <div className="w-6 h-10 rounded-full border-2 border-primary/30 flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-primary/50 rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* What is Inner Soul Bright */}
      <section className="py-24 bg-gradient-ethereal">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <span className="text-primary font-body text-sm uppercase tracking-widest">
                  Quiénes Somos
                </span>
                <h2 className="font-heading text-4xl md:text-5xl font-light text-foreground">
                  Un espacio de <span className="text-gradient-gold font-medium">luz y claridad</span>
                </h2>
              </div>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                Inner Soul Bright es un espacio de acompañamiento espiritual y energético basado en la espiritualidad universal, con respeto por todas las creencias y caminos.
              </p>

              <div className="grid grid-cols-2 gap-4">
                {["Claridad mental", "Alivio energético", "Protección espiritual", "Propósito de vida"].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-foreground">
                    <div className="w-2 h-2 rounded-full bg-primary" />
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
                  src={energyOrb}
                  alt="Energía luminosa y geometría sagrada"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-2xl bg-primary/10 backdrop-blur-sm border border-gold/20 flex items-center justify-center">
                <Sparkles className="w-12 h-12 text-primary" />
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
            <blockquote className="relative py-8 px-12 bg-background rounded-2xl shadow-soft border border-gold/10">
              <div className="absolute top-4 left-6 text-6xl text-gold/20 font-heading">"</div>
              <p className="font-heading text-2xl md:text-3xl text-foreground italic relative z-10">
                No trabajamos desde el miedo. Trabajamos desde la luz, la calma y la responsabilidad.
              </p>
            </blockquote>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <span className="text-primary font-body text-sm uppercase tracking-widest">
              Servicios
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-light text-foreground">
              Cómo podemos <span className="text-gradient-gold font-medium">acompañarte</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <div
                key={service.title}
                className="group p-8 rounded-2xl bg-card border border-border hover:border-gold/30 hover:shadow-card transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-heading text-xl font-medium text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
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
      <section className="py-24 bg-sage/20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center space-y-4 mb-12">
              <span className="text-sage-dark font-body text-sm uppercase tracking-widest">
                Ética y Confianza
              </span>
              <h2 className="font-heading text-4xl md:text-5xl font-light text-foreground">
                Un espacio <span className="italic">seguro</span>
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {values.map((value) => (
                <div
                  key={value.text}
                  className="flex items-center gap-4 p-6 rounded-xl bg-background border border-border"
                >
                  <div className="w-12 h-12 rounded-lg bg-sage/30 flex items-center justify-center flex-shrink-0">
                    <value.icon className="w-6 h-6 text-sage-dark" />
                  </div>
                  <span className="font-body text-foreground">{value.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5" />
        <div className="container relative z-10 mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="font-heading text-4xl md:text-5xl font-light text-foreground">
              ¿Sientes que es momento de comprender lo que estás viviendo?
            </h2>
            <p className="text-xl text-muted-foreground">
              Si buscas fortalecer tu camino con claridad y protección, este es un espacio seguro para hacerlo.
            </p>
            <Button variant="hero" size="xl" asChild>
              <Link to="/sobre-nosotros#contacto">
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
