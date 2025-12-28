import { motion } from "motion/react";
import { fadeUp, staggerContainer, fadeIn, viewportOptions } from "@/lib/animations";
import { benefitsLeft, benefitsRight } from "./data";
import whyChooseUs from "@/assets/why-choose-us.png";

const WhyChooseUsSection = () => {
  return (
    <motion.section
      className="py-24 pb-8 bg-white"
      initial="initial"
      whileInView="animate"
      viewport={viewportOptions}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          className="text-center space-y-4 mb-0"
          variants={fadeUp}
        >
          <span className="text-celestial font-body text-sm uppercase tracking-widest">
            Tu Bienestar es Nuestra Prioridad
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-light text-foreground">
            ¿Por qué <span className="text-primary font-medium">escogernos</span>?
          </h2>
        </motion.div>

        <motion.div
          className="relative flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-0"
          variants={fadeUp}
        >
          {/* Left Benefits - Curved */}
          <motion.div
            className="flex flex-col gap-6 lg:pr-8 lg:relative"
            variants={staggerContainer}
          >
            {benefitsLeft.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                className={`flex items-center gap-4 p-5 rounded-2xl bg-cream border border-border max-w-xs transition-all hover:shadow-lg hover:border-celestial/30 ${
                  index === 0 ? 'lg:translate-x-8' : index === 2 ? 'lg:translate-x-8' : 'lg:translate-x-0'
                }`}
                variants={fadeIn}
              >
                <div className="w-12 h-12 rounded-xl bg-celestial/10 flex items-center justify-center flex-shrink-0">
                  <benefit.icon className="w-6 h-6 text-celestial" />
                </div>
                <div>
                  <h4 className="font-heading text-xl font-medium text-foreground">{benefit.title}</h4>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Center Image */}
          <motion.div
            className="relative lg:mx-8 flex-shrink-0"
            variants={fadeIn}
            transition={{ delay: 0.3 }}
          >
            <div className="w-72 h-96 lg:w-[600px] lg:h-[700px] rounded-3xl overflow-hidden">
              <img
                src={whyChooseUs}
                alt="Meditación y bienestar"
                className="w-full h-full object-contain object-center"
              />
            </div>
            {/* Decorative glow */}
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-b from-celestial/10 via-primary/5 to-transparent -z-10 blur-2xl" />
          </motion.div>

          {/* Right Benefits - Curved */}
          <motion.div
            className="flex flex-col gap-6 lg:pl-8 lg:relative"
            variants={staggerContainer}
          >
            {benefitsRight.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                className={`flex items-center gap-4 p-5 rounded-2xl bg-cream border border-border max-w-xs transition-all hover:shadow-lg hover:border-celestial/30 ${
                  index === 0 ? 'lg:-translate-x-8' : index === 2 ? 'lg:-translate-x-8' : 'lg:-translate-x-0'
                }`}
                variants={fadeIn}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <benefit.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-heading text-xl font-medium text-foreground">{benefit.title}</h4>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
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

