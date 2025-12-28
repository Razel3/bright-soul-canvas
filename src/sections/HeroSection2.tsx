import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Zap } from "lucide-react";
import { motion } from "motion/react";
import { fadeUp, staggerContainer, viewportOptions } from "@/lib/animations";
import { features } from "./data";
import heroMeditation from "/home4.png";
import { getWhatsAppUrl } from "@/lib/consts";

const HeroSection = () => {
  return (
    <motion.section
      className="relative min-h-screen flex items-center pt-16 sm:pt-20 md:pt-24 lg:pt-12 bg-background overflow-hidden"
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

      {/* Solid background for left side */}
      <div className="absolute inset-y-0 left-0 right-1/2 z-0 bg-background" />

      {/* Background Image - From center to right */}
      <div
        className="absolute inset-y-0 left-1/2 right-0 z-0"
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
        </div>
      </div>
    </motion.section>
  );
};

export default HeroSection;

