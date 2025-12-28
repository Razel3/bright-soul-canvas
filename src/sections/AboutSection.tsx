import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { fadeUp, slideInLeft, slideInRight, viewportOptions } from "@/lib/animations";
import energyHealingHands from "/who.jpg";

const AboutSection = () => {
  const items = ["Claridad mental", "Alivio energético", "Protección espiritual", "Propósito de vida"];

  return (
    <motion.section
      className="py-16 sm:py-20 md:py-24 bg-white relative overflow-hidden"
      initial="initial"
      whileInView="animate"
      viewport={viewportOptions}
    >
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-celestial/5 blur-3xl" />
      <div className="container relative z-10 mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
          <motion.div
            className="space-y-8"
            variants={slideInLeft}
          >
            <motion.div className="space-y-4" variants={fadeUp}>
              <span className="text-celestial font-body text-sm uppercase tracking-widest">
                Quién Soy
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-light text-foreground">
                Un espacio de <span className="text-primary font-medium">luz y claridad</span>
              </h2>
            </motion.div>
            
            <motion.p
              className="text-base text-muted-foreground leading-relaxed"
              variants={fadeUp}
            >
              Inner Soul Bright es un espacio de acompañamiento espiritual y energético basado en la espiritualidad universal, con respeto por todas las creencias y caminos.
            </motion.p>

            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4"
              variants={fadeUp}
            >
              {items.map((item, index) => (
                <div key={item} className="flex items-center gap-2 text-foreground">
                  <div className={`w-2 h-2 rounded-full ${index % 2 === 0 ? 'bg-primary' : 'bg-celestial'}`} />
                  <span className="font-body text-base">{item}</span>
                </div>
              ))}
            </motion.div>

            <motion.div variants={fadeUp}>
              <Button variant="outline" size="lg" asChild>
                <Link to="/sobre-mi">
                  Conoce Mi Historia
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            className="relative"
            variants={slideInRight}
          >
            <div className="aspect-square rounded-3xl overflow-hidden shadow-card">
              <img
                src={energyHealingHands}
                alt="Sanadora espiritual con energía luminosa dorada y azul"
                className="w-full h-full object-cover"
              />
            </div>
            <motion.div
              className="absolute -bottom-6 -left-6 w-32 h-32 rounded-2xl bg-celestial/10 backdrop-blur-sm border border-celestial/20 flex items-center justify-center"
              variants={fadeUp}
              transition={{ delay: 0.3 }}
            >
              <Sparkles className="w-12 h-12 text-celestial" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default AboutSection;

