import { Eye, Leaf, Shield, Compass, Check, X, Sparkles, Star } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import { useTranslation } from "react-i18next";
import serviceReading from "/services/service1.jpg";
import serviceCleansing from "/services/service2.jpg";
import serviceProtection from "/services/service3.jpg";
import serviceAlignment from "/services/service4.jpg";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "motion/react";
import { fadeUp, fadeIn, staggerContainer, viewportOptions } from "@/lib/animations";

const ServicesPage = () => {
  const { t } = useTranslation();
  const baseUrl = "https://innersoulbright.com";
  const services = [
    {
      icon: Eye,
      title: t('servicesPage.detailed.energyReading.title'),
      subtitle: t('servicesPage.detailed.energyReading.subtitle'),
      image: serviceReading,
      color: "celestial",
      forWho: t('servicesPage.detailed.energyReading.forWho'),
      includes: (t('servicesPage.detailed.energyReading.includes', { returnObjects: true }) as string[]),
      ethics: t('servicesPage.detailed.energyReading.ethics'),
    },
    {
      icon: Leaf,
      title: t('servicesPage.detailed.energyCleansing.title'),
      subtitle: t('servicesPage.detailed.energyCleansing.subtitle'),
      image: serviceCleansing,
      color: "sage",
      forWho: t('servicesPage.detailed.energyCleansing.forWho'),
      includes: (t('servicesPage.detailed.energyCleansing.includes', { returnObjects: true }) as string[]),
      ethics: t('servicesPage.detailed.energyCleansing.ethics'),
    },
    {
      icon: Shield,
      title: t('servicesPage.detailed.spiritualProtection.title'),
      subtitle: t('servicesPage.detailed.spiritualProtection.subtitle'),
      image: serviceProtection,
      color: "gold",
      forWho: t('servicesPage.detailed.spiritualProtection.forWho'),
      includes: (t('servicesPage.detailed.spiritualProtection.includes', { returnObjects: true }) as string[]),
      ethics: t('servicesPage.detailed.spiritualProtection.ethics'),
    },
    {
      icon: Compass,
      title: t('servicesPage.detailed.alignment.title'),
      subtitle: t('servicesPage.detailed.alignment.subtitle'),
      image: serviceAlignment,
      color: "celestial",
      forWho: t('servicesPage.detailed.alignment.forWho'),
      includes: (t('servicesPage.detailed.alignment.includes', { returnObjects: true }) as string[]),
      ethics: t('servicesPage.detailed.alignment.ethics'),
    },
  ];

  const processSteps = [
    {
      number: "01",
      title: t('servicesPage.process.steps.intention.title'),
      description: t('servicesPage.process.steps.intention.description'),
      optional: false,
    },
    {
      number: "02",
      title: t('servicesPage.process.steps.reading.title'),
      description: t('servicesPage.process.steps.reading.description'),
      optional: true,
    },
    {
      number: "03",
      title: t('servicesPage.process.steps.cleansing.title'),
      description: t('servicesPage.process.steps.cleansing.description'),
      optional: true,
    },
    {
      number: "04",
      title: t('servicesPage.process.steps.protection.title'),
      description: t('servicesPage.process.steps.protection.description'),
      optional: true,
    },
    {
      number: "05",
      title: t('servicesPage.process.steps.integration.title'),
      description: t('servicesPage.process.steps.integration.description'),
      optional: false,
    },
    {
      number: "06",
      title: t('servicesPage.process.steps.followup.title'),
      description: t('servicesPage.process.steps.followup.description'),
      optional: true,
    },
  ];

  const sevenDayPlan = [
    { day: t('servicesPage.sevenDays.days.day1.day'), title: t('servicesPage.sevenDays.days.day1.title'), activity: t('servicesPage.sevenDays.days.day1.activity') },
    { day: t('servicesPage.sevenDays.days.day2.day'), title: t('servicesPage.sevenDays.days.day2.title'), activity: t('servicesPage.sevenDays.days.day2.activity') },
    { day: t('servicesPage.sevenDays.days.day3.day'), title: t('servicesPage.sevenDays.days.day3.title'), activity: t('servicesPage.sevenDays.days.day3.activity') },
    { day: t('servicesPage.sevenDays.days.day4.day'), title: t('servicesPage.sevenDays.days.day4.title'), activity: t('servicesPage.sevenDays.days.day4.activity') },
    { day: t('servicesPage.sevenDays.days.day5.day'), title: t('servicesPage.sevenDays.days.day5.title'), activity: t('servicesPage.sevenDays.days.day5.activity') },
    { day: t('servicesPage.sevenDays.days.day6.day'), title: t('servicesPage.sevenDays.days.day6.title'), activity: t('servicesPage.sevenDays.days.day6.activity') },
    { day: t('servicesPage.sevenDays.days.day7.day'), title: t('servicesPage.sevenDays.days.day7.title'), activity: t('servicesPage.sevenDays.days.day7.activity') },
  ];

  const dosList = (t('servicesPage.consultation.dos.items', { returnObjects: true }) as string[]);
  const dontsList = (t('servicesPage.consultation.donts.items', { returnObjects: true }) as string[]);
  const forWhoItems = (t('servicesPage.forWho.items', { returnObjects: true }) as string[]);

  const servicesJsonLd = services.map((service) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    "name": service.title,
    "description": `${service.title}: ${service.subtitle}. ${service.forWho}`,
    "provider": {
      "@type": "Organization",
      "name": "Inner Soul Bright"
    },
    "serviceType": service.title,
    "areaServed": "Worldwide"
  }));

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Servicios | Inner Soul Bright - Lectura, Limpieza y Protección Energética"
        description="Servicios de acompañamiento espiritual: Lectura Energética, Limpieza Energética, Protección Espiritual y Alineación y Propósito. Herramientas para tu bienestar espiritual y energético."
        keywords="lectura energética, limpieza energética, protección espiritual, alineación y propósito, servicios espirituales, limpieza de energía, protección energética"
        canonicalUrl={`${baseUrl}/servicios`}
        jsonLd={servicesJsonLd}
      />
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
              {t('servicesPage.hero.badge')}
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-light text-foreground">
              {t('servicesPage.hero.title')} <span className="text-primary font-medium">{t('servicesPage.hero.titleHighlight')}</span>
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              {t('servicesPage.hero.description')}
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
              {t('servicesPage.consultation.title')} <span className="italic">{t('servicesPage.consultation.titleItalic')}</span>
            </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                {t('servicesPage.consultation.description')}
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
                  {t('servicesPage.consultation.dos.title')}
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
                  {t('servicesPage.consultation.donts.title')}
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
                    {t('servicesPage.forWho.title')}
                  </span>
                  <span className="text-lg sm:text-xl font-body text-muted-foreground">
                    •
                  </span>
                  {forWhoItems.map((item, idx) => (
                    <span key={idx} className="contents">
                      <span className="text-base sm:text-lg md:text-xl font-body text-foreground/70">
                        {item}
                      </span>
                      <span className="text-lg sm:text-xl font-body text-muted-foreground">
                        •
                      </span>
                    </span>
                  ))}
                  <span className="text-xl sm:text-2xl md:text-3xl font-heading text-foreground/60 font-medium">
                    {t('servicesPage.forWho.title')}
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
              {t('servicesPage.detailed.badge')}
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-light text-foreground">
              {t('servicesPage.detailed.title')} <span className="text-primary font-medium">{t('servicesPage.detailed.titleHighlight')}</span>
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
                    alt={`${services[0].title} - ${services[0].subtitle}. Análisis del campo energético personal y guía espiritual.`}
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
                    alt={`${services[1].title} - ${services[1].subtitle}. Liberación de energías densas y restauración del equilibrio energético.`}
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
                    alt={`${services[2].title} - ${services[2].subtitle}. Fortalecimiento del campo áurico y técnicas de protección personalizadas.`}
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
                    alt={`${services[3].title} - ${services[3].subtitle}. Exploración de tu misión de vida y clarificación de bloqueos hacia el propósito.`}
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
              {t('servicesPage.process.badge')}
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-light text-foreground">
              {t('servicesPage.process.title')} <span className="text-gradient-gold font-medium">{t('servicesPage.process.titleHighlight')}</span>
            </h2>
          </motion.div>

          <motion.p
            className="text-center text-sm sm:text-base text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed"
            variants={fadeUp}
          >
            {t('servicesPage.process.description')}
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
                    {t('servicesPage.process.optional')}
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
                {t('servicesPage.sevenDays.badge')}
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-light text-foreground">
                {t('servicesPage.sevenDays.title')} <span className="italic">{t('servicesPage.sevenDays.titleItalic')}</span>
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                {t('servicesPage.sevenDays.description')}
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
                      src="/logo1.png" 
                      alt="Logo Inner Soul Bright" 
                      className="w-7 h-7 sm:w-8 sm:h-8 md:w-8 md:h-8 lg:w-10 lg:h-10"
                    />
                  </div>
                </div>
              </div>
            </div>
            <h3 className="font-heading text-2xl text-foreground">
              {t('servicesPage.disclaimer.title')}
            </h3>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              {t('servicesPage.disclaimer.description')}
            </p>
          </div>
        </div>
      </motion.section>

      <Footer />
    </div>
  );
};

export default ServicesPage;
