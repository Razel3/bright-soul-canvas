import { motion } from "motion/react";
import { useTranslation } from "react-i18next";
import { fadeUp, staggerContainer, fadeIn, viewportOptions } from "@/lib/animations";
import { benefitsLeft, benefitsRight } from "./data";
import whyChooseUs from "/why.png";

const WhyChooseUsSection = () => {
  const { t } = useTranslation();
  const benefitsLeftKeys = ['deepHealing', 'personalizedGuidance', 'renewedEnergy'];
  const benefitsRightKeys = ['safeSpace', 'mentalClarity', 'innerPeace'];
  
  // Combine all benefits for mobile view
  const allBenefitsKeys = [...benefitsLeftKeys, ...benefitsRightKeys];
  const allBenefits = [...benefitsLeft, ...benefitsRight];
  
  return (
    <motion.section
      className="py-12 sm:py-16 md:py-20 lg:py-24 bg-[#FDFDFD]"
      initial="initial"
      whileInView="animate"
      viewport={viewportOptions}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center space-y-3 sm:space-y-4 mb-8 sm:mb-12 lg:mb-16"
          variants={fadeUp}
        >
          <span className="text-celestial font-body text-xs md:text-sm uppercase tracking-widest">
            {t('whyChooseUs.badge')}
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-light text-foreground">
            {t('whyChooseUs.title')} <span className="text-primary font-medium">{t('whyChooseUs.titleHighlight')}</span>
          </h2>
        </motion.div>

        {/* Mobile View: All benefits in order, then image */}
        <div className="lg:hidden">
          <motion.div
            className="flex flex-col gap-4 sm:gap-5 mb-8 sm:mb-10"
            variants={staggerContainer}
          >
            {allBenefitsKeys.map((key, index) => {
              const isLeft = index < 3;
              const benefit = allBenefits[index];
              const Icon = benefit.icon;
              
              return (
                <motion.div
                  key={key}
                  className="flex items-center gap-4 p-4 sm:p-5 rounded-2xl bg-cream border border-border w-full transition-all hover:shadow-lg hover:border-celestial/30"
                  variants={fadeIn}
                >
                  <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    isLeft ? 'bg-celestial/10' : 'bg-primary/10'
                  }`}>
                    <Icon className={`w-6 h-6 sm:w-7 sm:h-7 ${
                      isLeft ? 'text-celestial' : 'text-primary'
                    }`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-heading text-lg sm:text-xl font-medium text-foreground mb-1">
                      {t(`whyChooseUs.benefits.${key}.title`)}
                    </h4>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                      {t(`whyChooseUs.benefits.${key}.description`)}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Mobile Image */}
          <motion.div
            className="relative flex justify-center"
            variants={fadeIn}
            transition={{ delay: 0.3 }}
          >
            <div className="w-full max-w-sm sm:max-w-md rounded-3xl overflow-hidden">
              <img
                src={whyChooseUs}
                alt={t('whyChooseUs.imageAlt')}
                className="w-full h-auto object-contain object-center"
              />
            </div>
          </motion.div>
        </div>

        {/* Desktop View: Original layout */}
        <motion.div
          className="hidden lg:flex relative flex-row items-center justify-center gap-0"
          variants={fadeUp}
        >
          {/* Left Benefits - Curved */}
          <motion.div
            className="flex flex-col gap-6 pr-8 relative"
            variants={staggerContainer}
          >
            {benefitsLeftKeys.map((key, index) => (
              <motion.div
                key={key}
                className={`flex items-center gap-4 p-5 rounded-2xl bg-cream border border-border max-w-xs transition-all hover:shadow-lg hover:border-celestial/30 ${
                  index === 0 ? 'translate-x-8' : index === 2 ? 'translate-x-8' : 'translate-x-0'
                }`}
                variants={fadeIn}
              >
                <div className="w-14 h-14 rounded-xl bg-celestial/10 flex items-center justify-center flex-shrink-0">
                  {(() => {
                    const Icon = benefitsLeft[index].icon;
                    return <Icon className="w-7 h-7 text-celestial" />;
                  })()}
                </div>
                <div>
                  <h4 className="font-heading text-xl font-medium text-foreground mb-1">
                    {t(`whyChooseUs.benefits.${key}.title`)}
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {t(`whyChooseUs.benefits.${key}.description`)}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Center Image */}
          <motion.div
            className="relative mx-8 flex-shrink-0"
            variants={fadeIn}
            transition={{ delay: 0.3 }}
          >
            <div className="w-[600px] h-[700px] rounded-3xl overflow-hidden">
              <img
                src={whyChooseUs}
                alt={t('whyChooseUs.imageAlt')}
                className="w-full h-full object-contain object-center"
              />
            </div>
          </motion.div>

          {/* Right Benefits - Curved */}
          <motion.div
            className="flex flex-col gap-6 pl-8 relative"
            variants={staggerContainer}
          >
            {benefitsRightKeys.map((key, index) => (
              <motion.div
                key={key}
                className={`flex items-center gap-4 p-5 rounded-2xl bg-cream border border-border max-w-xs transition-all hover:shadow-lg hover:border-celestial/30 ${
                  index === 0 ? '-translate-x-8' : index === 2 ? '-translate-x-8' : '-translate-x-0'
                }`}
                variants={fadeIn}
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  {(() => {
                    const Icon = benefitsRight[index].icon;
                    return <Icon className="w-7 h-7 text-primary" />;
                  })()}
                </div>
                <div>
                  <h4 className="font-heading text-xl font-medium text-foreground mb-1">
                    {t(`whyChooseUs.benefits.${key}.title`)}
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {t(`whyChooseUs.benefits.${key}.description`)}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default WhyChooseUsSection;

