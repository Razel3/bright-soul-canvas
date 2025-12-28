import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Zap } from "lucide-react";
import { motion } from "motion/react";
import { fadeUp, fadeIn, slideInLeft, slideInRight, staggerContainer, viewportOptions } from "@/lib/animations";
import { features } from "./data";
import forestNature from "/home2.png";
import heroMeditation from "/home4.png";
import heroHealing from "/home3.png";
import logoPlaceholder from "@/assets/logo-placeholder.svg";
import { getWhatsAppUrl } from "@/lib/consts";

const HeroSection = () => {
  return (
    <motion.section
      className="relative min-h-screen flex items-center pt-16 sm:pt-20 md:pt-24 lg:pt-12 bg-mesh-gradient overflow-hidden"
      initial="initial"
      animate="animate"
    >
      {/* Decorative botanical elements */}
      <div className="absolute bottom-0 left-0 w-64 h-64 opacity-20">
        <svg viewBox="0 0 200 200" fill="none" className="w-full h-full text-muted-foreground/30">
          <path d="M20 180 Q40 140, 30 100 Q20 60, 50 40" stroke="currentColor" strokeWidth="1" fill="none"/>
          <circle cx="50" cy="35" r="4" fill="currentColor"/>
          <circle cx="35" cy="50" r="3" fill="currentColor"/>
          <path d="M60 180 Q80 150, 70 120 Q60 90, 85 70" stroke="currentColor" strokeWidth="1" fill="none"/>
          <circle cx="85" cy="65" r="3" fill="currentColor"/>
        </svg>
      </div>
      <div className="absolute bottom-0 right-0 w-64 h-64 opacity-20 transform scale-x-[-1]">
        <svg viewBox="0 0 200 200" fill="none" className="w-full h-full text-muted-foreground/30">
          <path d="M20 180 Q40 140, 30 100 Q20 60, 50 40" stroke="currentColor" strokeWidth="1" fill="none"/>
          <circle cx="50" cy="35" r="4" fill="currentColor"/>
          <circle cx="35" cy="50" r="3" fill="currentColor"/>
          <path d="M60 180 Q80 150, 70 120 Q60 90, 85 70" stroke="currentColor" strokeWidth="1" fill="none"/>
          <circle cx="85" cy="65" r="3" fill="currentColor"/>
        </svg>
      </div>

      <div className="container relative z-10 mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-8 items-center">
          {/* Left Content */}
          <motion.div
            className="space-y-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={viewportOptions}
          >
            <motion.h1
              className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium text-foreground leading-tight"
              variants={fadeUp}
            >
              Sanación Espiritual, Meditación y Autocuidado para una{" "}
              <span className="text-primary">Vida Equilibrada</span>
            </motion.h1>

            <motion.div
              className="hidden sm:block w-16 h-0.5 bg-muted-foreground/30"
              variants={fadeUp}
            />

            <motion.p
              className="text-base text-muted-foreground leading-relaxed max-w-md"
              variants={fadeUp}
            >
              Acompañamiento espiritual y energético basado en la espiritualidad universal, con respeto por todas las creencias y caminos.
            </motion.p>

            {/* CTAs */}
            <motion.div
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4"
              variants={fadeUp}
            >
              <Button variant="hero" size="sm" asChild className="rounded-full px-5 sm:px-6 md:h-12 md:px-8 text-xs sm:text-sm md:text-base flex-1 sm:flex-none whitespace-nowrap">
                <a href={getWhatsAppUrl()}>
                  Reserva tu Consulta
                </a>
              </Button>
              <Button variant="outline" size="sm" asChild className="rounded-full px-5 sm:px-6 md:h-12 md:px-8 border-foreground/20 hover:bg-foreground/5 text-xs sm:text-sm md:text-base flex-1 sm:flex-none whitespace-nowrap">
                <Link to="/sobre-mi">
                  Conoce Más
                </Link>
              </Button>
            </motion.div>

            {/* Features */}
            <motion.div
              className="hidden sm:grid grid-cols-2 gap-x-8 gap-y-3 pt-4"
              variants={fadeUp}
            >
              {features.map((feature) => (
                <div key={feature} className="flex items-center gap-2 text-muted-foreground">
                  <Zap className="w-4 h-4 text-celestial" />
                  <span className="text-sm font-body">{feature}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right - Image Collage */}
          <motion.div
            className="relative aspect-[3/4] sm:aspect-square lg:aspect-auto h-auto lg:h-[700px] w-full max-w-[320px] sm:max-w-[450px] md:max-w-[550px] lg:max-w-none mx-auto lg:mx-0"
            variants={slideInRight}
            initial="initial"
            whileInView="animate"
            viewport={viewportOptions}
          >
            {/* Top Image - Circular - NATURALEZA */}
            <motion.div
              className="absolute top-0 right-0 w-[58%] h-[38%] lg:top-0 lg:right-4 lg:w-72 lg:h-72 rounded-full overflow-hidden shadow-lg"
              variants={fadeIn}
              initial="initial"
              whileInView="animate"
              viewport={viewportOptions}
              transition={{ delay: 0.2 }}
            >
              <img
                src={forestNature}
                alt="Bosque místico con luz natural"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Center Image - Large oval - MEDITACIÓN */}
            <motion.div
              className="absolute top-[18%] left-0 w-[64%] h-[62%] lg:top-24 lg:left-8 lg:w-80 lg:h-[480px] rounded-full overflow-hidden shadow-xl"
              variants={fadeIn}
              initial="initial"
              whileInView="animate"
              viewport={viewportOptions}
              transition={{ delay: 0.3 }}
            >
              <img
                src={heroMeditation}
                alt="Sesión de meditación"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Bottom Right Image - Circular oval - SANACIÓN */}
            <motion.div
              className="absolute bottom-[2%] right-0 w-[58%] h-[52%] lg:bottom-0 lg:right-0 lg:w-72 lg:h-[400px] rounded-full overflow-hidden shadow-xl"
              variants={fadeIn}
              initial="initial"
              whileInView="animate"
              viewport={viewportOptions}
              transition={{ delay: 0.4 }}
            >
              <img
                src={heroHealing}
                alt="Manos con energía sanadora"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Circular Badge - Con fondo blanco */}
            <motion.div
              className="absolute top-[48%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10"
              variants={fadeIn}
              initial="initial"
              whileInView="animate"
              viewport={viewportOptions}
              transition={{ delay: 0.5 }}
            >
              <div className="relative w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 lg:w-40 lg:h-40">
                {/* White background circle */}
                <div className="absolute inset-0 rounded-full bg-white shadow-xl" />
                {/* Rotating text */}
                <svg className="w-full h-full animate-spin-slow relative z-10" viewBox="0 0 100 100">
                  <defs>
                    <path id="textCircle" d="M 50,50 m -35,0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0"/>
                  </defs>
                  <text className="text-[8.5px] sm:text-[9px] md:text-[7px] fill-foreground/70 uppercase tracking-widest font-body">
                    <textPath href="#textCircle">
                      Luz • Alma • Espíritu • Energía • Sanación •
                    </textPath>
                  </text>
                </svg>
                {/* Center logo */}
                <div className="absolute inset-0 flex items-center justify-center z-20">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-14 md:h-14 lg:w-16 lg:h-16 rounded-full bg-celestial/10 flex items-center justify-center">
                    <img 
                      src={logoPlaceholder} 
                      alt="Logo Inner Soul Bright" 
                      className="w-7 h-7 sm:w-8 sm:h-8 md:w-8 md:h-8 lg:w-10 lg:h-10"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default HeroSection;

