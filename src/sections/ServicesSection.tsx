import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { fadeUp, staggerContainer, viewportOptions } from "@/lib/animations";
import { services } from "./data";

const ServicesSection = () => {
  // Mapeo de imágenes a servicios para mejor alineación:
  // service2.jpg (energía en cabeza) → Lectura Energética
  // service1.jpg (smudging/limpieza) → Limpieza Energética
  // service4.jpg (sanación con luz) → Protección Espiritual
  // service3.jpg (chakras) → Alineación y Propósito
  const serviceImages = [
    "/services/service2.jpg", // Lectura Energética - energía en la cabeza sugiere percepción/lectura
    "/services/service1.jpg", // Limpieza Energética - smudging stick es clásico para limpieza
    "/services/service4.jpg", // Protección Espiritual - luz dorada de sanación representa protección
    "/services/service3.jpg", // Alineación y Propósito - chakras están directamente relacionados con alineación
  ];

  return (
    <section className="py-16 sm:py-20 md:py-24 bg-gradient-to-br from-blue-50/60 via-blue-50/40 to-transparent relative overflow-hidden">
      <div className="container relative z-10 mx-auto px-4 lg:px-8">
        <motion.div
          className="text-center space-y-4 mb-16"
          initial="initial"
          whileInView="animate"
          viewport={viewportOptions}
          variants={fadeUp}
        >
          <span className="text-celestial font-body text-sm uppercase tracking-widest">
            Servicios
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-light text-foreground">
            Cómo podemos <span className="text-primary font-medium">acompañarte</span>
          </h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
          initial="initial"
          whileInView="animate"
          viewport={viewportOptions}
          variants={staggerContainer}
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="group relative overflow-hidden rounded-2xl bg-background border border-border/50 hover:border-celestial/30 hover:shadow-xl"
              variants={fadeUp}
            >
              {/* Image Container with Hover Effects */}
              <div className="relative h-64 sm:h-80 overflow-hidden">
                <img
                  src={serviceImages[index]}
                  alt={service.title}
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
                />
                {/* Gradient Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                {/* Shine Effect on Hover */}
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-4 sm:p-6">
                <h3 className="font-heading text-xl font-medium text-foreground mb-3 group-hover:text-celestial transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {service.description}
                </p>
                <Link
                  to="/servicios"
                  className="inline-flex items-center gap-1 text-celestial text-sm font-medium hover:gap-2 transition-all group/link"
                >
                  Ver más <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;

