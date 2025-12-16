import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Eye, Leaf, Shield, Compass, Check, X, Sparkles, Star } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import serviceReading from "@/assets/service-reading.jpg";
import serviceCleansing from "@/assets/service-cleansing.jpg";
import serviceProtection from "@/assets/service-protection.jpg";
import serviceAlignment from "@/assets/service-alignment.jpg";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const ServicesPage = () => {
  const services = [
    {
      icon: Eye,
      title: "Lectura Energética",
      subtitle: "Comprensión Profunda",
      image: serviceReading,
      color: "celestial",
      forWho: "Para quienes buscan comprender su situación actual desde una perspectiva energética y espiritual.",
      includes: [
        "Análisis del campo energético personal",
        "Identificación de bloqueos y cargas",
        "Mensajes del alma y guía espiritual",
        "Recomendaciones personalizadas",
      ],
      result: "Mayor claridad sobre tu situación, comprensión de patrones y dirección para tus próximos pasos.",
      ethics: "La lectura es una herramienta de comprensión, no de adivinación. No predecimos el futuro ni tomamos decisiones por ti.",
    },
    {
      icon: Leaf,
      title: "Limpieza Energética",
      subtitle: "Liberación y Renovación",
      image: serviceCleansing,
      color: "sage",
      forWho: "Para quienes sienten cansancio inexplicable, cargas emocionales persistentes o energías que no les pertenecen. También acompaño desde la parte espiritual las terapias médicas (apoyo espiritual).",
      includes: [
        "Liberación de energías densas",
        "Corte de vínculos energéticos no saludables",
        "Restauración del equilibrio energético",
        "Técnicas de autocuidado para mantener la limpieza",
      ],
      result: "Sensación de ligereza, claridad mental, mayor energía vital y bienestar emocional.",
      ethics: "Recomendamos hábitos de higiene energética continua. Una sesión no es suficiente sin cambios de consciencia.",
    },
    {
      icon: Shield,
      title: "Protección Espiritual",
      subtitle: "Fortaleza Interior",
      image: serviceProtection,
      color: "gold",
      forWho: "Para quienes se sienten vulnerables energéticamente, trabajan con personas o experimentan ataques energéticos.",
      includes: [
        "Fortalecimiento del campo áurico",
        "Técnicas de protección personalizadas",
        "Herramientas para mantener límites energéticos",
        "Seguimiento y ajustes según necesidad",
      ],
      result: "Mayor sensación de seguridad, límites energéticos claros y herramientas prácticas de autocuidado.",
      ethics: "La protección espiritual es un proceso continuo que requiere tu participación activa y consciencia.",
    },
    {
      icon: Compass,
      title: "Alineación y Propósito",
      subtitle: "Tu Camino de Vida",
      image: serviceAlignment,
      color: "celestial",
      forWho: "Para quienes buscan reconectar con su esencia, encontrar dirección o tomar decisiones importantes.",
      includes: [
        "Exploración de tu misión de vida",
        "Identificación de talentos y dones",
        "Clarificación de bloqueos hacia el propósito",
        "Plan de acción alineado con tu alma",
      ],
      result: "Reconexión con tu esencia, claridad sobre tu camino y motivación renovada para avanzar.",
      ethics: "El propósito se descubre y se vive, no se impone. Facilitamos tu proceso de autoconocimiento.",
    },
  ];

  const processSteps = [
    {
      number: "01",
      title: "Intención y Contexto",
      description: "Conversación inicial para entender tu situación y establecer la intención de trabajo.",
      optional: false,
    },
    {
      number: "02",
      title: "Lectura Energética",
      description: "Exploramos tu campo energético para identificar información relevante y bloqueos.",
      optional: true,
    },
    {
      number: "03",
      title: "Limpieza",
      description: "Liberación de energías densas, cargas y vínculos que no te sirven.",
      optional: true,
    },
    {
      number: "04",
      title: "Protección",
      description: "Fortalecimiento de tu campo energético y herramientas de autocuidado.",
      optional: true,
    },
    {
      number: "05",
      title: "Integración",
      description: "Recomendaciones prácticas y plan para mantener tu bienestar.",
      optional: false,
    },
    {
      number: "06",
      title: "Seguimiento",
      description: "Sesiones de seguimiento para acompañar tu proceso de manera continua.",
      optional: true,
    },
  ];

  const sevenDayPlan = [
    { day: "Día 1", title: "Intención", activity: "Establece tu intención de limpieza. Escríbela y mantenla presente." },
    { day: "Día 2", title: "Agua", activity: "Baño o ducha consciente con sal marina. Visualiza la limpieza." },
    { day: "Día 3", title: "Espacio", activity: "Limpia y ordena tu espacio físico. Abre ventanas, deja entrar luz." },
    { day: "Día 4", title: "Alimentación", activity: "Consume alimentos ligeros y naturales. Hidratación abundante." },
    { day: "Día 5", title: "Mente", activity: "Meditación de 10-15 minutos. Silencio mental y conexión interior." },
    { day: "Día 6", title: "Emociones", activity: "Escritura liberadora. Expresa lo que necesites soltar." },
    { day: "Día 7", title: "Gratitud", activity: "Cierra el ciclo con gratitud. Celebra tu proceso de limpieza." },
  ];

  const dosList = [
    "Acompañamiento espiritual y energético",
    "Comprensión de tu situación desde lo espiritual",
    "Herramientas prácticas de autocuidado",
    "Respeto por tu libre albedrío",
    "Confidencialidad total",
    "Derivación responsable cuando sea necesario",
  ];

  const dontsList = [
    "Adivinación o predicción del futuro",
    "Dependencia o consultas repetitivas",
    "Promesas de resultados garantizados",
    "Intervención en decisiones médicas o psicológicas",
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-20 bg-gradient-ethereal relative overflow-hidden">
        <div className="absolute top-20 right-0 w-96 h-96 rounded-full bg-celestial/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-gold/10 blur-3xl" />
        <div className="container relative z-10 mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <span className="text-celestial font-body text-sm uppercase tracking-widest">
              Servicios
            </span>
            <h1 className="font-heading text-5xl md:text-6xl font-light text-foreground">
              Nuestro <span className="text-gradient-dual font-medium">Acompañamiento</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Un proceso de comprensión, liberación y fortalecimiento espiritual adaptado a tus necesidades.
            </p>
          </div>
        </div>
      </section>

      {/* What is a Consultation */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center space-y-4 mb-12">
              <h2 className="font-heading text-4xl font-light text-foreground">
                ¿Qué es una <span className="italic">consulta espiritual</span>?
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Una consulta espiritual es un espacio de acompañamiento donde exploramos tu situación desde una perspectiva energética y espiritual. No es adivinación ni dependencia — es comprensión e integración para tu crecimiento personal.
              </p>
            </div>

            {/* Do's and Don'ts */}
            <div className="grid md:grid-cols-2 gap-8">
              <div className="p-8 rounded-2xl bg-celestial-light/30 border border-celestial/30">
                <h3 className="font-heading text-2xl text-foreground mb-6 flex items-center gap-2">
                  <Check className="w-6 h-6 text-celestial-dark" />
                  Lo que SÍ hacemos
                </h3>
                <ul className="space-y-3">
                  {dosList.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-foreground">
                      <Check className="w-5 h-5 text-celestial-dark flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-8 rounded-2xl bg-card border border-border">
                <h3 className="font-heading text-2xl text-foreground mb-6 flex items-center gap-2">
                  <X className="w-6 h-6 text-muted-foreground" />
                  Lo que NO hacemos
                </h3>
                <ul className="space-y-3">
                  {dontsList.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-muted-foreground">
                      <X className="w-5 h-5 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Services - Creative Layout */}
      <section className="py-20 bg-cream-dark overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center space-y-4 mb-20">
            <span className="text-celestial font-body text-sm uppercase tracking-widest">
              En Detalle
            </span>
            <h2 className="font-heading text-4xl font-light text-foreground">
              Servicios <span className="text-gradient-dual font-medium">Detallados</span>
            </h2>
          </div>

          {/* Service 1 - Full Width Hero Card */}
          <div className="mb-24">
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-celestial-light/40 to-background shadow-elegant">
              <div className="grid lg:grid-cols-2">
                <div className="relative aspect-square lg:aspect-auto">
                  <img
                    src={services[0].image}
                    alt={services[0].title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-celestial-light/60 lg:block hidden" />
                </div>
                <div className="p-8 lg:p-12 flex flex-col justify-center relative">
                  <div className="absolute top-8 right-8 w-20 h-20 rounded-full bg-celestial/10 blur-2xl" />
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-celestial/20 flex items-center justify-center">
                      <Eye className="w-6 h-6 text-celestial-dark" />
                    </div>
                    <span className="text-celestial-dark text-sm uppercase tracking-widest font-medium">
                      {services[0].subtitle}
                    </span>
                  </div>
                  <h3 className="font-heading text-4xl font-medium text-foreground mb-6">
                    {services[0].title}
                  </h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">{services[0].forWho}</p>
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {services[0].includes.map((item) => (
                      <div key={item} className="flex items-start gap-2">
                        <Star className="w-4 h-4 text-celestial flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-foreground">{item}</span>
                      </div>
                    ))}
                  </div>
                  <div className="p-4 rounded-xl bg-background/60 backdrop-blur border border-celestial/20">
                    <p className="text-sm text-celestial-dark italic">{services[0].ethics}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Service 2 - Split with Overlapping Image */}
          <div className="mb-24">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 lg:order-2 relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-sage/30 to-sage-dark/20 rounded-3xl blur-xl" />
                <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-card">
                  <img
                    src={services[1].image}
                    alt={services[1].title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-2xl bg-sage/30 backdrop-blur-sm border border-sage/40 flex items-center justify-center">
                  <Leaf className="w-12 h-12 text-sage-dark" />
                </div>
              </div>
              <div className="lg:col-span-7 lg:order-1 lg:pr-12">
                <span className="text-sage-dark text-sm uppercase tracking-widest font-medium">
                  {services[1].subtitle}
                </span>
                <h3 className="font-heading text-4xl font-medium text-foreground mt-2 mb-6">
                  {services[1].title}
                </h3>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">{services[1].forWho}</p>
                <div className="space-y-4 mb-8">
                  {services[1].includes.map((item, idx) => (
                    <div key={item} className="flex items-center gap-4 p-3 rounded-xl bg-sage-light/30 border border-sage/20">
                      <span className="w-8 h-8 rounded-full bg-sage/30 flex items-center justify-center text-sm font-medium text-sage-dark">
                        {idx + 1}
                      </span>
                      <span className="text-foreground">{item}</span>
                    </div>
                  ))}
                </div>
                <div className="flex items-start gap-3 p-4 rounded-xl bg-card border border-border">
                  <Sparkles className="w-5 h-5 text-sage flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-muted-foreground">{services[1].result}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Service 3 - Centered with Decorative Elements */}
          <div className="mb-24 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-radial from-gold/10 to-transparent blur-3xl" />
            <div className="relative max-w-5xl mx-auto">
              <div className="text-center mb-12">
                <div className="inline-flex items-center gap-3 mb-4 px-6 py-3 rounded-full bg-gold/10 border border-gold/30">
                  <Shield className="w-5 h-5 text-gold-dark" />
                  <span className="text-gold-dark text-sm uppercase tracking-widest font-medium">
                    {services[2].subtitle}
                  </span>
                </div>
                <h3 className="font-heading text-4xl font-medium text-foreground mb-4">
                  {services[2].title}
                </h3>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{services[2].forWho}</p>
              </div>
              <div className="relative aspect-[21/9] rounded-3xl overflow-hidden shadow-elegant mb-12">
                <img
                  src={services[2].image}
                  alt={services[2].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <div className="flex flex-wrap justify-center gap-4">
                    {services[2].includes.map((item) => (
                      <div key={item} className="px-4 py-2 rounded-full bg-background/80 backdrop-blur-sm border border-gold/30 text-sm text-foreground">
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl bg-gold-light/30 border border-gold/20">
                  <h4 className="font-heading text-lg font-medium text-foreground mb-2">Resultado Esperado</h4>
                  <p className="text-muted-foreground">{services[2].result}</p>
                </div>
                <div className="p-6 rounded-2xl bg-card border border-border">
                  <h4 className="font-heading text-lg font-medium text-foreground mb-2">Nota Ética</h4>
                  <p className="text-muted-foreground italic">{services[2].ethics}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Service 4 - Timeline Style */}
          <div className="relative">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="relative">
                <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-card">
                  <img
                    src={services[3].image}
                    alt={services[3].title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full bg-celestial/20 backdrop-blur-sm border border-celestial/30 flex items-center justify-center">
                  <Compass className="w-10 h-10 text-celestial-dark" />
                </div>
              </div>
              <div>
                <span className="text-celestial-dark text-sm uppercase tracking-widest font-medium">
                  {services[3].subtitle}
                </span>
                <h3 className="font-heading text-4xl font-medium text-foreground mt-2 mb-6">
                  {services[3].title}
                </h3>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">{services[3].forWho}</p>
                <div className="relative pl-8 border-l-2 border-celestial/30 space-y-6 mb-8">
                  {services[3].includes.map((item, idx) => (
                    <div key={item} className="relative">
                      <div className="absolute -left-[25px] w-4 h-4 rounded-full bg-celestial/30 border-2 border-celestial" />
                      <p className="text-foreground">{item}</p>
                    </div>
                  ))}
                </div>
                <div className="p-5 rounded-2xl bg-gradient-to-br from-celestial-light/30 to-background border border-celestial/20">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-celestial/20 flex items-center justify-center flex-shrink-0">
                      <Sparkles className="w-5 h-5 text-celestial-dark" />
                    </div>
                    <div>
                      <h4 className="font-heading font-medium text-foreground mb-1">Tu Transformación</h4>
                      <p className="text-sm text-muted-foreground">{services[3].result}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-20 bg-background relative overflow-hidden">
        <div className="absolute top-1/2 left-0 w-72 h-72 rounded-full bg-celestial/5 blur-3xl -translate-y-1/2" />
        <div className="container relative z-10 mx-auto px-4 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <span className="text-primary font-body text-sm uppercase tracking-widest">
              El Proceso
            </span>
            <h2 className="font-heading text-4xl font-light text-foreground">
              Paso a <span className="text-gradient-gold font-medium">Paso</span>
            </h2>
          </div>

          <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto">
            Cada proceso es único. Algunos pasos son opcionales según tus necesidades específicas.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {processSteps.map((step) => (
              <div
                key={step.number}
                className="p-6 rounded-2xl bg-card border border-border hover:border-celestial/30 transition-colors group relative"
              >
                {step.optional && (
                  <span className="absolute top-3 right-3 text-xs px-2 py-1 rounded-full bg-celestial/10 text-celestial-dark">
                    Opcional
                  </span>
                )}
                <span className="text-5xl font-heading font-light text-gradient-dual">
                  {step.number}
                </span>
                <h3 className="font-heading text-xl font-medium text-foreground mt-4 mb-2">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7-Day Plan */}
      <section className="py-20 bg-celestial-light/20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center space-y-4 mb-12">
              <span className="text-celestial-dark font-body text-sm uppercase tracking-widest">
                Plan de Higiene Energética
              </span>
              <h2 className="font-heading text-4xl font-light text-foreground">
                7 Días de <span className="italic">Limpieza</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                Un plan sencillo para mantener tu energía clara después de tu sesión.
              </p>
            </div>

            <Accordion type="single" collapsible className="space-y-3">
              {sevenDayPlan.map((day) => (
                <AccordionItem
                  key={day.day}
                  value={day.day}
                  className="bg-background rounded-xl border border-border px-6"
                >
                  <AccordionTrigger className="hover:no-underline py-4">
                    <div className="flex items-center gap-4">
                      <span className="w-16 h-8 rounded-full bg-celestial/20 flex items-center justify-center text-sm font-medium text-celestial-dark">
                        {day.day}
                      </span>
                      <span className="font-heading text-lg text-foreground">
                        {day.title}
                      </span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pb-4 text-muted-foreground">
                    {day.activity}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-16 bg-card border-t border-b border-border">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <Sparkles className="w-8 h-8 text-celestial mx-auto" />
            <h3 className="font-heading text-2xl text-foreground">
              Aviso Importante
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Nuestros servicios no sustituyen atención médica, psicológica o psiquiátrica profesional. Si experimentas crisis emocionales graves, síntomas físicos persistentes o pensamientos de autolesión, te recomendamos buscar ayuda profesional especializada de inmediato.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-hero relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-64 h-64 rounded-full bg-celestial/10 blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-48 h-48 rounded-full bg-gold/10 blur-3xl" />
        <div className="container relative z-10 mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="font-heading text-4xl font-light text-foreground">
              ¿Listo para comenzar tu proceso?
            </h2>
            <p className="text-lg text-muted-foreground">
              Reserva tu consulta o escríbenos para evaluar tu caso.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="hero" size="xl" asChild>
                <Link to="/sobre-nosotros#contacto">
                  Reserva tu Consulta
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button variant="ethereal" size="xl" asChild>
                <Link to="/sobre-nosotros">
                  Conocer Más
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ServicesPage;
