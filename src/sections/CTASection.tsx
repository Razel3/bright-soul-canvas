import { Button } from "@/components/ui/button";
import { motion } from "motion/react";
import { fadeUp, slideInLeft, slideInRight, staggerContainer, viewportOptions } from "@/lib/animations";
import sectionCelestialCta from "/icta1.jpg";
import { getWhatsAppUrl } from "@/lib/consts";

const CTASection = () => {
  return (
    <motion.section
      className="relative overflow-hidden bg-celestial-dark"
      initial="initial"
      whileInView="animate"
      viewport={viewportOptions}
    >
      <div className="grid lg:grid-cols-2 min-h-[300px] lg:min-h-[450px]">
        {/* Left Side - Image */}
        <motion.div
          className="relative h-[350px] lg:h-auto lg:min-h-[450px] overflow-hidden"
          variants={slideInLeft}
          initial="initial"
          whileInView="animate"
          viewport={viewportOptions}
        >
          <div className="absolute inset-0">
            <img
              src={sectionCelestialCta}
              alt=""
              className="w-full h-full object-cover object-center"
              style={{ 
                objectFit: 'cover', 
                objectPosition: 'center',
                display: 'block',
                width: '100%',
                height: '100%'
              }}
            />
          </div>
          {/* Gradient overlay from transparent (left) to blue (right) */}
          <div className="absolute inset-0 bg-gradient-to-r via-transparent from-transparent to-celestial-dark z-10" />
        </motion.div>

        {/* Right Side - Celestial Blue Section with Content */}
        <motion.div
          className="relative bg-celestial-dark flex items-center justify-center py-12 lg:py-16 px-6 md:px-12 lg:px-16"
          variants={slideInRight}
          initial="initial"
          whileInView="animate"
          viewport={viewportOptions}
        >
          <motion.div
            className="max-w-xl space-y-6"
            variants={staggerContainer}
          >
            <motion.h2
              className="font-heading text-4xl md:text-5xl font-light text-white leading-tight"
              variants={fadeUp}
            >
              ¿Sientes que es momento de comprender lo que estás viviendo?
            </motion.h2>
            <motion.p
              className="text-base text-white/90 leading-relaxed"
              variants={fadeUp}
            >
              Si buscas fortalecer tu camino con claridad y protección, este es un espacio seguro para hacerlo.
            </motion.p>
            <motion.div variants={fadeUp}>
              <Button 
                variant="hero" 
                size="sm" 
                asChild
                className="text-sm"
              >
                <a href={getWhatsAppUrl()}>
                  Reserva tu Consulta
                </a>
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default CTASection;

