import { motion } from "motion/react";
import { fadeUp, slideInLeft, slideInRight, staggerContainer, viewportOptions } from "@/lib/animations";
import whoImage from "/about/me1.png";

const AboutMeSection = () => {
  return (
    <motion.section
      className="relative overflow-hidden bg-celestial-dark"
      initial="initial"
      whileInView="animate"
      viewport={viewportOptions}
    >
      <div className="grid lg:grid-cols-2 min-h-[400px] lg:min-h-[500px]">
        {/* Left Side - Image */}
        <motion.div
          className="relative h-[400px] lg:h-auto overflow-hidden"
          variants={slideInLeft}
          initial="initial"
          whileInView="animate"
          viewport={viewportOptions}
        >
          <div className="absolute inset-0">
            <img
              src={whoImage}
              alt="Guía Espiritual"
              className="w-full h-full object-cover object-center"
            />
          </div>
          {/* Gradient overlay from transparent to celestial-dark */}
          <div className="absolute inset-0 bg-gradient-to-b lg:bg-gradient-to-r from-transparent via-transparent to-celestial-dark z-10" />
        </motion.div>

        {/* Right Side - Content */}
        <motion.div
          className="relative bg-celestial-dark flex items-center py-12 lg:py-20 px-6 md:px-12 lg:px-16"
          variants={slideInRight}
          initial="initial"
          whileInView="animate"
          viewport={viewportOptions}
        >
          <motion.div
            className="max-w-xl space-y-8"
            variants={staggerContainer}
          >
            <div className="space-y-4">
              <motion.span 
                className="text-celestial-light font-body text-sm uppercase tracking-widest block"
                variants={fadeUp}
              >
                Sobre Mí
              </motion.span>
              <motion.h2
                className="font-heading text-4xl md:text-5xl font-light text-white leading-tight"
                variants={fadeUp}
              >
                Mi <span className="text-celestial-light font-medium">Camino y Propósito</span>
              </motion.h2>
            </div>
            
            <div className="space-y-6 text-lg text-white/80 leading-relaxed font-light">
              <motion.p variants={fadeUp}>
                Desde los 13 años percibo realidades energéticas que marcaron mi despertar espiritual. 
                Mi camino ha estado forjado por pruebas intensas que me enseñaron a reconocer y liberar 
                las cargas que detienen el avance del alma.
              </motion.p>
              <motion.p variants={fadeUp}>
                Como Guía Espiritual, mi misión es identificar bloqueos y acompañar procesos de restauración. 
                Trabajo para limpiar, alinear y proteger tu energía, permitiéndote reconectar con tu 
                propósito auténtico y recuperar la armonía.
              </motion.p>
            </div>

            <motion.div 
              className="pt-4 border-l-2 border-celestial-light/30 pl-6"
              variants={fadeUp}
            >
              <p className="font-heading text-2xl text-white italic font-light leading-relaxed">
                "Cuando el espíritu se limpia, la vida vuelve a fluir."
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default AboutMeSection;

