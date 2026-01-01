import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Zap } from "lucide-react";
import { motion } from "motion/react";
import { useTranslation } from "react-i18next";
import { fadeUp, staggerContainer, viewportOptions } from "@/lib/animations";
import { features } from "./data";
import heroMeditation from "/home5.png";
import { getWhatsAppUrl } from "@/lib/consts";

const HeroSection = () => {
  const { t } = useTranslation();
  
  return (
    <motion.section
      className="relative min-h-screen flex items-start lg:items-center pt-16 sm:pt-20 md:pt-24 lg:pt-12 bg-background overflow-hidden"
      initial="initial"
      animate="animate"
    >
      {/* Mobile: Single div with background image and gradient */}
      <div
        className="absolute inset-0 z-0 lg:hidden"
        style={{
          backgroundImage: `url(${heroMeditation})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        {/* Gradient overlay - transparent at bottom, almost transparent in center, white at top */}
        <div 
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to top, transparent 0%, transparent 40%, rgba(255, 255, 255, 0.2) 50%, rgba(255, 255, 255, 0.9) 80%, rgba(255, 255, 255, 0.95) 100%)'
          }}
        />
      </div>

      {/* Desktop: Two-column layout */}
      {/* Solid background for left side */}
      <div className="hidden lg:block absolute inset-y-0 left-0 right-1/2 z-0 bg-background" />

      {/* Background Image - From center to right */}
      <div
        className="hidden lg:block absolute inset-y-0 left-1/2 right-0 z-0"
        style={{
          backgroundImage: `url(${heroMeditation})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        {/* Gradient overlay - seamless transition that blends with the image */}
        <div 
          className="absolute inset-y-0 left-0 w-2/5"
          style={{
            background: 'linear-gradient(to right, hsl(40 33% 98%) 0%, hsl(38 32% 97% / 0.92) 25%, hsl(30 28% 95% / 0.75) 50%, hsl(25 25% 92% / 0.5) 70%, hsl(20 20% 88% / 0.25) 85%, transparent 100%)'
          }}
        />
      </div>

      <div className="container relative z-10 mx-auto px-4 lg:px-8 pt-6 sm:pt-20 md:pt-24 lg:pt-0">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-8 items-start lg:items-center">
          {/* Left Content */}
          <motion.div
            className="space-y-6 sm:space-y-8 mt-8 lg:mt-0"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={viewportOptions}
          >
            <motion.h1
              className="font-heading text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-tight text-foreground lg:text-foreground"
              variants={fadeUp}
            >
              <span className="lg:hidden">{t('hero.titleMobile')}</span>
              <span className="hidden lg:inline">{t('hero.title')}</span>
            </motion.h1>

            <motion.div
              className="hidden sm:block w-16 h-0.5 bg-muted-foreground/30"
              variants={fadeUp}
            />

            <motion.p
              className="text-sm sm:text-base leading-relaxed max-w-md text-foreground/90 lg:text-muted-foreground"
              variants={fadeUp}
            >
              {t('hero.description')}
            </motion.p>

            {/* CTAs */}
            <motion.div
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-4"
              variants={fadeUp}
            >
              <Button variant="hero" asChild className="rounded-full h-14 px-8 text-base font-medium sm:h-11 sm:px-6 sm:text-sm md:h-12 md:px-8 md:text-base flex-1 sm:flex-none whitespace-nowrap">
                <a href={getWhatsAppUrl()}>
                  {t('hero.bookButton')}
                </a>
              </Button>
              <Button variant="outline" asChild className="rounded-full h-14 px-8 text-base font-medium bg-white/5 backdrop-blur-md border-white/10 lg:bg-transparent lg:backdrop-blur-0 lg:border-foreground/20 hover:bg-white/30 lg:hover:bg-foreground/5 text-white lg:text-foreground sm:h-11 sm:px-6 sm:text-sm md:h-12 md:px-8 md:text-base flex-1 sm:flex-none whitespace-nowrap">
                <Link to="/sobre-mi">
                  {t('hero.learnMore')}
                </Link>
              </Button>
            </motion.div>

            {/* Features */}
            <motion.div
              className="hidden sm:grid grid-cols-2 gap-x-8 gap-y-3 pt-4"
              variants={fadeUp}
            >
              {Object.keys(t('hero.features', { returnObjects: true }) as Record<string, string>).map((key) => (
                <div key={key} className="flex items-center gap-2 text-muted-foreground">
                  <Zap className="w-4 h-4 text-celestial" />
                  <span className="text-sm font-body">{t(`hero.features.${key}`)}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default HeroSection;

