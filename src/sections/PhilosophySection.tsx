import { motion } from "motion/react";
import { Quote } from "lucide-react";
import { fadeUp, staggerContainer, viewportOptions } from "@/lib/animations";

const PhilosophySection = () => {
  return (
    <motion.section
      className="py-24 bg-background"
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
            className="text-primary font-body text-sm uppercase tracking-widest"
            variants={fadeUp}
          >
            Nuestra Filosofía
          </motion.span>
          <motion.h2
            className="font-heading text-4xl md:text-5xl font-light text-primary"
            variants={fadeUp}
          >
            Espiritualidad práctica
          </motion.h2>
          <motion.p
            className="text-base text-muted-foreground leading-relaxed"
            variants={fadeUp}
          >
            La espiritualidad no es escapar de la realidad, sino comprenderla con mayor profundidad. Trabajamos con conciencia, energía y decisiones conscientes — sin promesas vacías ni dramatismo.
          </motion.p>
          <motion.blockquote
            className="relative py-8 px-12 border border-celestial/40"
            variants={fadeUp}
          >
            <Quote className="absolute -top-3 left-4 w-8 h-8 text-celestial opacity-60" />
            <Quote className="absolute -bottom-3 right-4 w-8 h-8 text-celestial rotate-180 opacity-60" />
            <p className="font-heading text-base text-celestial italic relative z-10">
              Trabajo desde la luz, la calma y la responsabilidad.
            </p>
          </motion.blockquote>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default PhilosophySection;

