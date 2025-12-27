import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Heart, Star, Lightbulb, Scale, Sparkles, Mail, Phone, MapPin, Clock, Globe, Play } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import healerPortrait from "@/assets/healer-portrait.jpg";
import consultationSpace from "@/assets/consultation-space.jpg";
import meditationPeace from "@/assets/meditation-peace.jpg";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const AboutPage = () => {
  const values = [
    { icon: Heart, title: "Caridad", description: "Servicio desde el amor y la compasión genuina." },
    { icon: Star, title: "Elevación Moral", description: "Compromiso con el crecimiento espiritual y ético." },
    { icon: Scale, title: "Causa y Efecto", description: "Comprensión de la ley universal de acción y consecuencia." },
    { icon: Lightbulb, title: "Discernimiento", description: "Claridad para distinguir lo que nos eleva de lo que nos limita." },
    { icon: Sparkles, title: "Libre Albedrío", description: "Respeto absoluto por tu capacidad de decidir." },
  ];

  const ethicsPrinciples = [
    "Confidencialidad total de toda información compartida",
    "Consentimiento informado antes de cualquier trabajo energético",
    "Respeto de límites personales y energéticos",
    "Transparencia en métodos y expectativas",
    "Derivación responsable a profesionales cuando sea necesario",
  ];

  const faqs = [
    {
      question: "¿Necesito creer en algo específico?",
      answer: "No. Trabajamos desde una espiritualidad universal que respeta todas las creencias y caminos. Lo único necesario es una mente abierta y la disposición a explorar tu mundo interior.",
    },
    {
      question: "¿Esto es adivinación o predicción del futuro?",
      answer: "No. No predecimos el futuro ni practicamos adivinación. Nuestro trabajo se centra en la comprensión del presente, la liberación de cargas y el fortalecimiento de tu camino. El futuro lo creas tú con tus decisiones.",
    },
    {
      question: "¿Cuántas sesiones necesito?",
      answer: "Depende de tu situación y objetivos. Algunas personas encuentran claridad en una sesión, mientras que otras prefieren un acompañamiento continuo. Nunca fomentamos la dependencia — nuestro objetivo es empoderarte.",
    },
    {
      question: "¿Qué pasa si siento ataques energéticos?",
      answer: "Primero evaluamos tu situación para entender qué está sucediendo realmente. Trabajamos en protección y fortalecimiento de tu campo energético, además de darte herramientas prácticas para mantener tu bienestar. Siempre desde la calma, nunca desde el miedo.",
    },
    {
      question: "¿Y si tengo ansiedad o síntomas fuertes?",
      answer: "Si experimentas síntomas emocionales o físicos intensos, te recomendamos consultar primero con un profesional de salud mental o médico. Nuestro trabajo puede complementar un tratamiento profesional, pero nunca sustituirlo.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Fullscreen */}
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
        <div className="container relative z-10 mx-auto px-4 lg:px-8 pt-24">
          <div className="max-w-2xl space-y-8">
            <span className="inline-block px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white/90 font-body text-sm tracking-wider border border-white/20">
              Sanación Espiritual
            </span>
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-light text-white leading-tight">
              Donde la luz<br />
              <span className="italic">encuentra tu alma.</span>
            </h1>
            <Button 
              variant="outline" 
              size="lg" 
              asChild
              className="bg-white text-foreground hover:bg-white/90 border-0 rounded-full px-8 py-6 text-base font-medium"
            >
              <Link to="/servicios">
                Descubre más
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>

        {/* Floating Card */}
        <div className="absolute bottom-8 right-8 lg:bottom-16 lg:right-16 z-20 hidden md:block">
          <div className="flex items-center gap-4 p-3 pr-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 max-w-sm">
            <div className="relative w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
              <img
                src={consultationSpace}
                alt="Espacio de consulta"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                  <Play className="w-3 h-3 text-foreground ml-0.5" fill="currentColor" />
                </div>
              </div>
            </div>
            <div className="text-white">
              <h3 className="font-heading text-lg font-medium leading-tight">
                Experiencia de<br />sanación profunda
              </h3>
              <p className="text-sm text-white/70 mt-1">
                Descubre nuestro enfoque único...
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <span className="text-celestial font-body text-sm uppercase tracking-widest">
                  Quiénes Somos
                </span>
                <h2 className="font-heading text-4xl font-light text-foreground">
                  Inner Soul <span className="text-gradient-dual font-medium">Bright</span>
                </h2>
              </div>
              
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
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

      {/* Consultation Image Section */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="aspect-[21/9] rounded-3xl overflow-hidden shadow-card">
              <img
                src={consultationSpace}
                alt="Espacio de consulta espiritual con velas y cristales"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-cream-dark">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <span className="text-primary font-body text-sm uppercase tracking-widest">
              Inspiración y Valores
            </span>
            <h2 className="font-heading text-4xl font-light text-foreground">
              Lo que nos <span className="italic">guía</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Nuestro trabajo se inspira en principios universales de espiritualidad ética, responsable y centrada en el crecimiento del ser.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="p-6 rounded-2xl bg-background border border-border hover:border-celestial/30 hover:shadow-card transition-all text-center"
              >
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4 ${
                  index % 2 === 0 ? 'bg-primary/10' : 'bg-celestial/10'
                }`}>
                  <value.icon className={`w-7 h-7 ${index % 2 === 0 ? 'text-primary' : 'text-celestial'}`} />
                </div>
                <h3 className="font-heading text-lg font-medium text-foreground mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>

          <blockquote className="mt-16 max-w-3xl mx-auto text-center py-8 px-12 bg-background rounded-2xl shadow-soft border border-celestial/10">
            <p className="font-heading text-2xl text-foreground italic">
              "Fuera de la caridad no hay salvación. La práctica del bien es el camino seguro hacia la elevación del espíritu."
            </p>
            <footer className="mt-4 text-muted-foreground">
              — Inspirado en la filosofía espírita
            </footer>
          </blockquote>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-background scroll-mt-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="text-center space-y-4 mb-12">
              <span className="text-celestial font-body text-sm uppercase tracking-widest">
                Preguntas Frecuentes
              </span>
              <h2 className="font-heading text-4xl font-light text-foreground">
                Resuelve tus <span className="text-gradient-dual font-medium">dudas</span>
              </h2>
            </div>

            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`faq-${index}`}
                  className="bg-card rounded-xl border border-border px-6"
                >
                  <AccordionTrigger className="hover:no-underline py-5 text-left">
                    <span className="font-heading text-lg text-foreground pr-4">
                      {faq.question}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Ethics */}
      <section className="py-20 bg-celestial-light/20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center space-y-4 mb-12">
              <span className="text-celestial-dark font-body text-sm uppercase tracking-widest">
                Código Ético
              </span>
              <h2 className="font-heading text-4xl font-light text-foreground">
                Tu <span className="italic">seguridad</span> es prioridad
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {ethicsPrinciples.map((principle, index) => (
                <div
                  key={principle}
                  className="flex items-start gap-3 p-5 rounded-xl bg-background border border-border"
                >
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                    index % 2 === 0 ? 'bg-celestial/20' : 'bg-gold/20'
                  }`}>
                    <Sparkles className={`w-3 h-3 ${index % 2 === 0 ? 'text-celestial-dark' : 'text-gold-dark'}`} />
                  </div>
                  <span className="text-foreground">{principle}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="py-20 bg-background scroll-mt-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center space-y-4 mb-12">
              <span className="text-primary font-body text-sm uppercase tracking-widest">
                Contacto
              </span>
              <h2 className="font-heading text-4xl font-light text-foreground">
                Reserva tu <span className="text-gradient-dual font-medium">Consulta</span>
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="p-6 rounded-2xl bg-card border border-border">
                  <h3 className="font-heading text-xl font-medium text-foreground mb-4">
                    Información de Consulta
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-muted-foreground">
                      <Clock className="w-5 h-5 text-celestial" />
                      <span>Duración: 60-90 minutos aprox.</span>
                    </div>
                    <div className="flex items-center gap-3 text-muted-foreground">
                      <Globe className="w-5 h-5 text-celestial" />
                      <span>Modalidad: Online o Presencial</span>
                    </div>
                    <div className="flex items-center gap-3 text-muted-foreground">
                      <MapPin className="w-5 h-5 text-celestial" />
                      <span>Atención Internacional</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-celestial-light/30 border border-celestial/20">
                  <h3 className="font-heading text-xl font-medium text-foreground mb-4">
                    Para Reservar
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Envíanos un mensaje con tu nombre, zona horaria y una breve descripción de lo que te gustaría trabajar.
                  </p>
                  <div className="space-y-3">
                    <a
                      href="mailto:hello@innersoulbright.com"
                      className="flex items-center gap-3 p-4 rounded-xl bg-background border border-border hover:border-celestial/30 transition-colors"
                    >
                      <Mail className="w-5 h-5 text-celestial" />
                      <span className="text-foreground">hello@innersoulbright.com</span>
                    </a>
                    <a
                      href="https://wa.me/1234567890"
                      className="flex items-center gap-3 p-4 rounded-xl bg-background border border-border hover:border-celestial/30 transition-colors"
                    >
                      <Phone className="w-5 h-5 text-celestial" />
                      <span className="text-foreground">WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="p-8 rounded-2xl bg-gradient-hero border border-celestial/20 flex flex-col items-center justify-center text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-celestial/10 blur-2xl" />
                <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full bg-gold/10 blur-2xl" />
                <Sparkles className="w-16 h-16 text-celestial mb-6 relative z-10" />
                <h3 className="font-heading text-2xl text-foreground mb-4 relative z-10">
                  ¿Tienes dudas?
                </h3>
                <p className="text-muted-foreground mb-6 relative z-10">
                  Si no estás seguro/a de si este servicio es para ti, escríbenos y evaluaremos tu caso sin compromiso.
                </p>
                <Button variant="hero" size="lg" asChild className="relative z-10">
                  <a href="mailto:hello@innersoulbright.com">
                    Escríbenos
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Message */}
      <section className="py-20 bg-cream-dark border-t border-border">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <blockquote className="font-heading text-3xl md:text-4xl text-foreground italic leading-relaxed">
              "Que la luz de tu conciencia se eleve por encima de toda sombra, y que encuentres en tu camino la paz y claridad que mereces."
            </blockquote>
            <div className="flex items-center justify-center gap-2">
              <Sparkles className="w-5 h-5 text-celestial" />
              <span className="font-heading text-xl text-gradient-dual font-medium">
                Inner Soul Bright
              </span>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutPage;
