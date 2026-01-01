import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { useTranslation } from "react-i18next";
import { fadeUp, slideInLeft, slideInRight, viewportOptions } from "@/lib/animations";
import energyHealingHands from "/who12.png";

const AboutSection = () => {
  const { t } = useTranslation();

  return (
    <motion.section
      className="min-h-screen lg:h-screen py-16 md:py-0 bg-[#FEFDFE] relative overflow-hidden"
      initial="initial"
      whileInView="animate"
      viewport={viewportOptions}
    >
      <div className="container relative z-10 mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
          <motion.div
            className="space-y-8"
            variants={slideInLeft}
          >
            <motion.div className="space-y-4" variants={fadeUp}>
              <span className="text-celestial font-body text-sm uppercase tracking-widest">
                {t('about.badge')}
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-light text-foreground">
                {t('about.title')} <span className="text-primary font-medium">{t('about.titleHighlight')}</span>
              </h2>
            </motion.div>
            
            <motion.p
              className="text-sm sm:text-base text-muted-foreground leading-relaxed"
              variants={fadeUp}
            >
              {t('about.description')}
            </motion.p>

            <motion.div
              className="grid grid-cols-2 gap-3 sm:gap-4"
              variants={fadeUp}
            >
              {Object.keys(t('about.items', { returnObjects: true }) as Record<string, string>).map((key, index) => (
                <div key={key} className="flex items-center gap-2 text-foreground">
                  <div className={`w-2 h-2 rounded-full ${index % 2 === 0 ? 'bg-primary' : 'bg-celestial'}`} />
                  <span className="font-body text-sm sm:text-base">{t(`about.items.${key}`)}</span>
                </div>
              ))}
            </motion.div>

            <motion.div variants={fadeUp}>
              <Button variant="outline" asChild>
                <Link to="/sobre-mi">
                  {t('about.button')}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            className="relative"
            variants={slideInRight}
          >
            <div className=" rounded-3xl overflow-hidden ">
              <img
                src={energyHealingHands}
                alt={t('about.imageAlt')}
                className="w-full h-full object-contain"
              />
            </div>
 
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default AboutSection;

