import { Eye, Leaf, Shield, Compass, Check, X, Sparkles, Star } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import serviceReading from "/services/service1.jpg";
import serviceCleansing from "/services/service2.jpg";
import serviceProtection from "/services/service3.jpg";
import serviceAlignment from "/services/service4.jpg";
import logoPlaceholder from "@/assets/logo-placeholder.svg";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "motion/react";
import { fadeUp, fadeIn, staggerContainer, viewportOptions } from "@/lib/animations";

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
    "Dependencia o consultas repetitivas",
    "Promesas de resultados garantizados",
    "Intervención en decisiones médicas o psicológicas",
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero */}
      <motion.section
        className="pt-24 sm:pt-28 md:pt-32 pb-16 sm:pb-20 bg-mesh-gradient relative overflow-hidden"
        initial="initial"
        whileInView="animate"
        viewport={viewportOptions}
        variants={fadeUp}
      >
        <div className="absolute top-20 right-0 w-96 h-96 rounded-full bg-celestial/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-gold/10 blur-3xl" />
        <div className="container relative z-10 mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="text-celestial font-body text-xs md:text-sm uppercase tracking-widest">
              Servicios
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-light text-foreground">
              Mi <span className="text-primary font-medium">Acompañamiento</span>
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Un proceso de comprensión, liberación y fortalecimiento espiritual adaptado a tus necesidades.
            </p>
          </div>
        </div>
      </motion.section>

      {/* What is a Consultation */}
      <motion.section
        className="py-16 sm:py-20 md:py-24 bg-background"
        initial="initial"
        whileInView="animate"
        viewport={viewportOptions}
        variants={fadeUp}
      >
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <motion.div
              className="text-center space-y-4 mb-12 md:mb-16"
              variants={fadeUp}
            >
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-light text-foreground">
              ¿Qué es una <span className="italic">consulta espiritual</span>?
            </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Una consulta espiritual es un espacio de acompañamiento donde exploramos tu situación desde una perspectiva energética y espiritual. No es adivinación ni dependencia — es comprensión e integración para tu crecimiento personal.
              </p>
            </motion.div>

            {/* Do's and Don'ts */}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8"
              variants={staggerContainer}
            >
              <motion.div
                className="p-6 sm:p-8 rounded-2xl bg-celestial-light/30 border border-celestial/30"
                variants={fadeIn}
                transition={{ delay: 0.1 }}
              >
                <h3 className="font-heading text-xl font-medium text-foreground mb-6 flex items-center gap-2">
                  <Check className="w-6 h-6 text-celestial-dark" />
                  Lo que SÍ hacemos
                </h3>
                <ul className="space-y-3">
                  {dosList.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-foreground">
                      <Check className="w-5 h-5 text-celestial-dark flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                className="p-6 sm:p-8 rounded-2xl bg-card border border-border"
                variants={fadeIn}
                transition={{ delay: 0.2 }}
              >
                <h3 className="font-heading text-xl font-medium text-foreground mb-6 flex items-center gap-2">
                  <X className="w-6 h-6 text-muted-foreground" />
                  Lo que NO hacemos
                </h3>
                <ul className="space-y-3">
                  {dontsList.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-muted-foreground">
                      <X className="w-5 h-5 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Infinite Scrolling Text Section */}
      <motion.section
        className="py-12 sm:py-16 bg-gray-100 overflow-hidden relative"
        initial="initial"
        whileInView="animate"
        viewport={viewportOptions}
        variants={fadeUp}
      >
        <div className="relative group">
          {/* Infinite scrolling text */}
          <div className="flex overflow-hidden">
            <div className="flex animate-scroll-infinite group-hover:animate-scroll-infinite-slow whitespace-nowrap">
              {/* Scrolling items - duplicated for seamless loop */}
              {[...Array(2)].map((_, setIndex) => (
                <div key={setIndex} className="flex items-center gap-6 sm:gap-8 px-6 sm:px-8">
                  <span className="text-xl sm:text-2xl md:text-3xl font-heading text-foreground/60 font-medium">
                    ¿Para quién es?
                  </span>
                  <span className="text-lg sm:text-xl font-body text-muted-foreground">
                    •
                  </span>
                  <span className="text-base sm:text-lg md:text-xl font-body text-foreground/70">
                    Sientes que necesitas claridad o dirección
                  </span>
                  <span className="text-lg sm:text-xl font-body text-muted-foreground">
                    •
                  </span>
                  <span className="text-base sm:text-lg md:text-xl font-body text-foreground/70">
                    Estás en un proceso de cambio personal o profesional
                  </span>
                  <span className="text-lg sm:text-xl font-body text-muted-foreground">
                    •
                  </span>
                  <span className="text-base sm:text-lg md:text-xl font-body text-foreground/70">
                    Buscas equilibrio emocional y energético
                  </span>
                  <span className="text-lg sm:text-xl font-body text-muted-foreground">
                    •
                  </span>
                  <span className="text-xl sm:text-2xl md:text-3xl font-heading text-foreground/60 font-medium">
                    ¿Para quién es?
                  </span>
                  <span className="text-lg sm:text-xl font-body text-muted-foreground">
                    •
                  </span>
                  <span className="text-base sm:text-lg md:text-xl font-body text-foreground/70">
                    Quieres reconectar con tu intuición y propósito
                  </span>
                  <span className="text-lg sm:text-xl font-body text-muted-foreground">
                    •
                  </span>
                  <span className="text-base sm:text-lg md:text-xl font-body text-foreground/70">
                    Deseas un acompañamiento consciente y respetuoso
                  </span>
                  <span className="text-lg sm:text-xl font-body text-muted-foreground">
                    •
                  </span>
                  <span className="text-base sm:text-lg md:text-xl font-body text-foreground/70">
                    No necesitas experiencia previa, solo apertura
                  </span>
                  <span className="text-lg sm:text-xl font-body text-muted-foreground">
                    •
                  </span>
                  <span className="text-base sm:text-lg md:text-xl font-body text-foreground/70">
                    Espacio de sanación y liberación energética
                  </span>
                  <span className="text-lg sm:text-xl font-body text-muted-foreground">
                    •
                  </span>
                  <span className="text-base sm:text-lg md:text-xl font-body text-foreground/70">
                    Acompañamiento espiritual personalizado
                  </span>
                  <span className="text-lg sm:text-xl font-body text-muted-foreground">
                    •
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* Detailed Services - Creative Layout */}
      <section className="py-16 sm:py-20 md:py-24 bg-cream-dark overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            className="text-center space-y-4 mb-12 md:mb-16"
            initial="initial"
            whileInView="animate"
            viewport={viewportOptions}
            variants={fadeUp}
          >
            <span className="text-celestial font-body text-xs md:text-sm uppercase tracking-widest">
              En Detalle
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-light text-foreground">
              Servicios <span className="text-primary font-medium">Detallados</span>
            </h2>
          </motion.div>

          {/* Service 1 - Full Width Hero Card */}
          <motion.div
            className="mb-16"
            initial="initial"
            whileInView="animate"
            viewport={viewportOptions}
            variants={fadeUp}
          >
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-celestial-light/30 via-celestial-light/10 to-background shadow-elegant">
              <div className="grid lg:grid-cols-2">
                <motion.div
                  className="relative h-56 sm:h-64 lg:h-[500px] order-1"
                  variants={fadeIn}
                  transition={{ delay: 0.1 }}
                >
                  <img
                    src={services[0].image}
                    alt={services[0].title}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                <motion.div
                  className="p-6 sm:p-8 lg:p-12 flex flex-col justify-center relative lg:h-[500px] order-2"
                  variants={fadeIn}
                  transition={{ delay: 0.2 }}
                >
                  <div className="absolute top-6 right-6 w-16 h-16 rounded-full bg-celestial/10 blur-2xl" />
                  <div className="hidden lg:flex items-center gap-2 mb-4">
                    <div className="w-10 h-10 rounded-full bg-celestial/20 flex items-center justify-center">
                      {(() => {
                        const Icon = services[0].icon;
                        return <Icon className="w-5 h-5 text-celestial-dark" />;
                      })()}
                    </div>
                    <span className="text-celestial-dark text-xs uppercase tracking-widest font-medium">
                      {services[0].subtitle}
                    </span>
                  </div>
                  <h3 className="font-heading text-3xl font-medium text-foreground mb-5">
                    {services[0].title}
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground mb-6 leading-relaxed">{services[0].forWho}</p>
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {services[0].includes.map((item) => (
                      <div key={item} className="flex items-start gap-2">
                        <Star className="w-4 h-4 text-celestial flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-foreground">{item}</span>
                      </div>
                    ))}
                  </div>
                  <div className="p-4 rounded-xl bg-background/60 backdrop-blur border border-celestial/20">
                    <p className="text-sm text-celestial-dark italic leading-relaxed">{services[0].ethics}</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Service 2 - Alternated Order */}
          <motion.div
            className="mb-16"
            initial="initial"
            whileInView="animate"
            viewport={viewportOptions}
            variants={fadeUp}
          >
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-sage-light/30 via-sage-light/10 to-background shadow-elegant">
              <div className="grid lg:grid-cols-2">
                <motion.div
                  className="relative h-56 sm:h-64 lg:h-[500px] order-1 lg:order-2"
                  variants={fadeIn}
                  transition={{ delay: 0.1 }}
                >
                  <img
                    src={services[1].image}
                    alt={services[1].title}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                <motion.div
                  className="p-6 sm:p-8 lg:p-12 flex flex-col justify-center relative lg:h-[500px] order-2 lg:order-1"
                  variants={fadeIn}
                  transition={{ delay: 0.2 }}
                >
                  <div className="absolute top-6 left-6 w-16 h-16 rounded-full bg-sage/10 blur-2xl" />
                  <div className="hidden lg:flex items-center gap-2 mb-4">
                    <div className="w-10 h-10 rounded-full bg-sage/20 flex items-center justify-center">
                      {(() => {
                        const Icon = services[1].icon;
                        return <Icon className="w-5 h-5 text-sage-dark" />;
                      })()}
                    </div>
                    <span className="text-sage-dark text-xs uppercase tracking-widest font-medium">
                      {services[1].subtitle}
                    </span>
                  </div>
                  <h3 className="font-heading text-3xl font-medium text-foreground mb-5">
                    {services[1].title}
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground mb-6 leading-relaxed">{services[1].forWho}</p>
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {services[1].includes.map((item) => (
                      <div key={item} className="flex items-start gap-2">
                        <Star className="w-4 h-4 text-sage flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-foreground">{item}</span>
                      </div>
                    ))}
                  </div>
                  <div className="p-4 rounded-xl bg-background/60 backdrop-blur border border-sage/20">
                    <p className="text-sm text-sage-dark italic leading-relaxed">{services[1].ethics}</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Service 3 - Same Order as Service 1 */}
          <motion.div
            className="mb-16"
            initial="initial"
            whileInView="animate"
            viewport={viewportOptions}
            variants={fadeUp}
          >
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-gold-light/30 via-gold-light/10 to-background shadow-elegant">
              <div className="grid lg:grid-cols-2">
                <motion.div
                  className="relative h-56 sm:h-64 lg:h-[500px] order-1"
                  variants={fadeIn}
                  transition={{ delay: 0.1 }}
                >
                  <img
                    src={services[2].image}
                    alt={services[2].title}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                <motion.div
                  className="p-6 sm:p-8 lg:p-12 flex flex-col justify-center relative lg:h-[500px] order-2"
                  variants={fadeIn}
                  transition={{ delay: 0.2 }}
                >
                  <div className="absolute top-6 right-6 w-16 h-16 rounded-full bg-gold/10 blur-2xl" />
                  <div className="hidden lg:flex items-center gap-2 mb-4">
                    <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center">
                      {(() => {
                        const Icon = services[2].icon;
                        return <Icon className="w-5 h-5 text-gold-dark" />;
                      })()}
                    </div>
                    <span className="text-gold-dark text-xs uppercase tracking-widest font-medium">
                      {services[2].subtitle}
                    </span>
                  </div>
                  <h3 className="font-heading text-3xl font-medium text-foreground mb-5">
                    {services[2].title}
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground mb-6 leading-relaxed">{services[2].forWho}</p>
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {services[2].includes.map((item) => (
                      <div key={item} className="flex items-start gap-2">
                        <Star className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-foreground">{item}</span>
                      </div>
                    ))}
                  </div>
                  <div className="p-4 rounded-xl bg-background/60 backdrop-blur border border-gold/20">
                    <p className="text-sm text-gold-dark italic leading-relaxed">{services[2].ethics}</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Service 4 - Alternated Order */}
          <motion.div
            className="relative"
            initial="initial"
            whileInView="animate"
            viewport={viewportOptions}
            variants={fadeUp}
          >
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-celestial-light/30 via-celestial-light/10 to-background shadow-elegant">
              <div className="grid lg:grid-cols-2">
                <motion.div
                  className="relative h-56 sm:h-64 lg:h-[500px] order-1 lg:order-2"
                  variants={fadeIn}
                  transition={{ delay: 0.1 }}
                >
                  <img
                    src={services[3].image}
                    alt={services[3].title}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                <motion.div
                  className="p-6 sm:p-8 lg:p-12 flex flex-col justify-center relative lg:h-[500px] order-2 lg:order-1"
                  variants={fadeIn}
                  transition={{ delay: 0.2 }}
                >
                  <div className="absolute top-6 left-6 w-16 h-16 rounded-full bg-celestial/10 blur-2xl" />
                  <div className="hidden lg:flex items-center gap-2 mb-4">
                    <div className="w-10 h-10 rounded-full bg-celestial/20 flex items-center justify-center">
                      {(() => {
                        const Icon = services[3].icon;
                        return <Icon className="w-5 h-5 text-celestial-dark" />;
                      })()}
                    </div>
                    <span className="text-celestial-dark text-xs uppercase tracking-widest font-medium">
                      {services[3].subtitle}
                    </span>
                  </div>
                  <h3 className="font-heading text-3xl font-medium text-foreground mb-5">
                    {services[3].title}
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground mb-6 leading-relaxed">{services[3].forWho}</p>
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {services[3].includes.map((item) => (
                      <div key={item} className="flex items-start gap-2">
                        <Star className="w-4 h-4 text-celestial flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-foreground">{item}</span>
                      </div>
                    ))}
                  </div>
                  <div className="p-4 rounded-xl bg-background/60 backdrop-blur border border-celestial/20">
                    <p className="text-sm text-celestial-dark italic leading-relaxed">{services[3].ethics}</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Process Steps */}
      <motion.section
        className="py-16 sm:py-20 md:py-24 bg-background relative overflow-hidden"
        initial="initial"
        whileInView="animate"
        viewport={viewportOptions}
        variants={fadeUp}
      >
        <div className="absolute top-1/2 left-0 w-72 h-72 rounded-full bg-celestial/5 blur-3xl -translate-y-1/2" />
        <div className="container relative z-10 mx-auto px-4 lg:px-8">
          <motion.div
            className="text-center space-y-4 mb-12 md:mb-16"
            variants={fadeUp}
          >
            <span className="text-primary font-body text-xs md:text-sm uppercase tracking-widest">
              El Proceso
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-light text-foreground">
              Paso a <span className="text-gradient-gold font-medium">Paso</span>
            </h2>
          </motion.div>

          <motion.p
            className="text-center text-sm sm:text-base text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed"
            variants={fadeUp}
          >
            Cada proceso es único. Algunos pasos son opcionales según tus necesidades específicas.
          </motion.p>
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-5xl mx-auto"
            variants={staggerContainer}
          >
            {processSteps.map((step) => (
              <motion.div
                key={step.number}
                className="p-4 sm:p-6 rounded-2xl bg-card border border-border hover:border-celestial/30 transition-colors group relative"
                variants={fadeUp}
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
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* 7-Day Plan */}
      <motion.section
        className="py-16 sm:py-20 md:py-24 bg-celestial-light/20"
        initial="initial"
        whileInView="animate"
        viewport={viewportOptions}
        variants={fadeUp}
      >
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <motion.div
              className="text-center space-y-4 mb-12 md:mb-16"
              variants={fadeUp}
            >
              <span className="text-celestial-dark font-body text-xs md:text-sm uppercase tracking-widest">
                Plan de Higiene Energética
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-light text-foreground">
                7 Días de <span className="italic">Limpieza</span>
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Un plan sencillo para mantener tu energía clara después de tu sesión.
              </p>
            </motion.div>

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
                      <span className="font-heading text-xl font-medium text-foreground">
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
      </motion.section>

      {/* Disclaimer */}
      <motion.section
        className="py-16 sm:py-20 md:py-24 bg-card border-t border-b border-border"
        initial="initial"
        whileInView="animate"
        viewport={viewportOptions}
        variants={fadeUp}
      >
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            {/* Circular Badge - Con fondo blanco */}
            <div className="flex justify-center mb-4">
              <div className="relative w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36">
                {/* White background circle */}
                <div className="absolute inset-0 rounded-full bg-white shadow-xl" />
                {/* Rotating text */}
                <svg className="w-full h-full animate-spin-slow relative z-10" viewBox="0 0 100 100">
                  <defs>
                    <path id="textCircleDisclaimer" d="M 50,50 m -35,0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0"/>
                  </defs>
                  <text className="text-[8.5px] sm:text-[9px] md:text-[7px] fill-foreground/70 uppercase tracking-widest font-body">
                    <textPath href="#textCircleDisclaimer">
                      Luz • Alma • Espíritu • Energía • Sanación •
                    </textPath>
                  </text>
                </svg>
                {/* Center logo */}
                <div className="absolute inset-0 flex items-center justify-center z-20">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-14 md:h-14 lg:w-16 lg:h-16 rounded-full bg-celestial/10 flex items-center justify-center">
                    <img 
                      src={logoPlaceholder} 
                      alt="Logo Inner Soul Bright" 
                      className="w-7 h-7 sm:w-8 sm:h-8 md:w-8 md:h-8 lg:w-10 lg:h-10"
                    />
                  </div>
                </div>
              </div>
            </div>
            <h3 className="font-heading text-2xl text-foreground">
              Aviso Importante
            </h3>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Mis servicios no sustituyen atención médica, psicológica o psiquiátrica profesional. Si experimentas crisis emocionales graves, síntomas físicos persistentes o pensamientos de autolesión, te recomiendo buscar ayuda profesional especializada de inmediato.
            </p>
          </div>
        </div>
      </motion.section>

      <Footer />
    </div>
  );
};

export default ServicesPage;
