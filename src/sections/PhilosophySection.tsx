import { motion } from "motion/react";
import { Quote } from "lucide-react";
import { useTranslation } from "react-i18next";
import { fadeUp, staggerContainer, viewportOptions } from "@/lib/animations";

const PhilosophySection = () => {
  const { t } = useTranslation();
  
  return (
    <motion.section
      className="py-16 sm:py-20 md:py-24 bg-background"
      initial="initial"
      whileInView="animate"
      viewport={viewportOptions}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          className="max-w-4xl mx-auto text-center space-y-8"
          variants={staggerContainer}
        >
          <motion.span
            className="text-primary font-body text-xs md:text-sm uppercase tracking-widest"
            variants={fadeUp}
          >
            {t('philosophy.badge')}
          </motion.span>
          <motion.h2
            className="font-heading text-3xl sm:text-4xl md:text-5xl font-light text-primary"
            variants={fadeUp}
          >
            {t('philosophy.title')}
          </motion.h2>
          <motion.p
            className="text-sm text-muted-foreground leading-relaxed"
            variants={fadeUp}
          >
            {t('philosophy.description')}
          </motion.p>
          <motion.blockquote
            className="relative py-6 sm:py-8 px-6 sm:px-12 border border-celestial/40"
            variants={fadeUp}
          >
            <Quote className="absolute -top-3 left-4 w-8 h-8 text-celestial opacity-60" />
            <Quote className="absolute -bottom-3 right-4 w-8 h-8 text-celestial rotate-180 opacity-60" />
            <p className="font-heading text-2xl sm:text-3xl md:text-3xl text-celestial italic relative z-10">
              {t('philosophy.quote')}
            </p>
          </motion.blockquote>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default PhilosophySection;

