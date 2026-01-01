import { motion } from "motion/react";
import { useState } from "react";
import { fadeUp, slideInLeft, slideInRight, staggerContainer, viewportOptions } from "@/lib/animations";
import { ArrowRight } from "lucide-react";
import whoImage from "/about/me.png";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

const AboutMeSection = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  return (
    <motion.section
      className="relative overflow-hidden bg-background"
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
          {/* Gradient overlay from transparent to background */}
          <div className="absolute inset-0 bg-gradient-to-b lg:bg-gradient-to-r from-transparent via-transparent to-background z-10" />
        </motion.div>

        {/* Right Side - Content */}
        <motion.div
          className="relative bg-background flex items-center py-10 sm:py-12 lg:py-20 px-4 sm:px-6 md:px-12 lg:px-16"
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
                className="text-primary font-body text-xs md:text-sm uppercase tracking-widest block"
                variants={fadeUp}
              >
                Sobre Mí
              </motion.span>
              <motion.h2
                className="font-heading text-3xl sm:text-4xl md:text-5xl font-light text-foreground leading-tight"
                variants={fadeUp}
              >
                Mi <span className="text-celestial font-medium">Camino y Propósito</span>
              </motion.h2>
            </div>
            
            <div className="space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed font-light">
              <motion.p variants={fadeUp}>
                Es un espacio de sanación espiritual profunda, liberación energética y reconexión
                con el propósito del alma. Ayudo a restaurar el equilibrio, liberar cargas espirituales,
                reordenar la energía de la persona y reconectar con la luz y el camino verdadero.
              </motion.p>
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
              className="pt-4 border-l-2 border-celestial/30 pl-6"
              variants={fadeUp}
            >
              <p className="font-heading text-xl text-foreground italic font-light leading-relaxed">
                "Cuando el espíritu se limpia, la vida vuelve a fluir."
              </p>
            </motion.div>

            <motion.div variants={fadeUp}>
              {/* Mobile Button - Similar to HeroSection2 */}
              <Button
                variant="outline"
                className="lg:hidden rounded-full h-14 px-8 text-base font-medium flex-1 sm:flex-none whitespace-nowrap mt-4"
                onClick={() => {
                  const element = document.getElementById('valores');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
              >
                Conoce mis Valores
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              
              {/* Desktop Button - Dialog */}
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline" className="hidden lg:inline-flex mt-4">
                    Saber más
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto p-4 sm:p-6">
                  <DialogHeader className="px-2 sm:px-0">
                    <DialogTitle className="font-heading text-xl sm:text-2xl text-foreground">
                      Mi Camino y Propósito
                    </DialogTitle>
                    <DialogDescription className="text-sm sm:text-base">
                      Un espacio de sanación espiritual profunda
                    </DialogDescription>
                  </DialogHeader>
                  
                  <div className="space-y-6 text-sm sm:text-base text-muted-foreground leading-relaxed px-2 sm:px-0">
                    {/* Quién soy - Primero */}
                    <div className="border-b border-border pb-6">
                      <h3 className="font-heading text-lg sm:text-xl text-foreground mb-4 font-medium">
                        ✨ Quién soy
                      </h3>
                      <div className="space-y-4">
                        <p>
                          Desde muy joven, alrededor de los 13 años, comencé a percibir realidades que no
                          podían ser explicadas desde lo visible. Sensaciones, presencias, mensajes y
                          movimientos energéticos se manifestaban con claridad, marcando el inicio de un
                          despertar espiritual temprano.
                        </p>
                        <p>
                          Mi camino no ha sido sencillo. A lo largo de los años he atravesado bloqueos
                          espirituales profundos, cargas energéticas externas y pruebas intensas que
                          pusieron a prueba mi fuerza interior, mi fe y mi propósito. Estas experiencias no me
                          debilitaron: me formaron, me afinaron y me enseñaron a reconocer las dinámicas
                          espirituales que afectan a las personas cuando intentan avanzar en su camino de
                          luz.
                        </p>
                        <p>
                          Hoy trabajo como Guía Espiritual, canalizando mensajes a través de la escucha
                          espiritual, la intuición profunda y la lectura energética. Con el tiempo, he aprendido y recibido rituales de armonización y sanación,
                          siempre guiado por mis guías espirituales, quienes indican cuándo y cómo actuar,
                          qué obras realizar y qué procesos son necesarios para la liberación de cargas, la
                          protección espiritual y la atracción de bienestar, estabilidad y apertura de caminos.
                        </p>
                        <p>
                          Mi misión no es imponer, sino acompañar, limpiar, alinear y proteger. Percibo la energía de las
                          personas, identifico bloqueos, cargas y desequilibrios, y ayudo a comprender su cuadro espiritual, a sanar ciclos repetitivos, a liberar
                          influencias energéticas negativas y a reconectarse con su propósito espiritual
                          auténtico.
                        </p>
                        <p>
                          Trabajo desde una energía mística, luminosa, ancestral y protectora, respetando
                          el libre albedrío, el proceso individual y el ritmo del alma.
                        </p>
                        <p className="font-heading text-base sm:text-lg text-celestial italic mt-4 pt-4 border-t border-border">
                          "Cuando el espíritu se limpia, la vida vuelve a fluir."
                        </p>
                      </div>
                    </div>

                    {/* Mi Espacio - Segundo */}
                    <div className="border-b border-border pb-6">
                      <h3 className="font-heading text-lg sm:text-xl text-foreground mb-4 font-medium">
                        Mi Espacio de Acompañamiento
                      </h3>
                      <p className="mb-4">
                        Este es un espacio de sanación espiritual profunda, liberación energética y reconexión
                        con el propósito del alma. A través de mi acompañamiento, trabajo para:
                      </p>
                      <ul className="list-disc list-inside space-y-2 ml-4">
                        <li>Restaurar el equilibrio energético y espiritual</li>
                        <li>Liberar cargas espirituales que impiden el avance</li>
                        <li>Reordenar y armonizar la energía de la persona</li>
                        <li>Reconectar con la luz interior y el camino verdadero del alma</li>
                      </ul>
                    </div>

                    {/* Servicios Espirituales - Tercero */}
                    <div>
                      <h3 className="font-heading text-lg sm:text-xl text-foreground mb-4 font-medium">
                        ✨ Servicios Espirituales
                      </h3>
                      
                      <div className="space-y-6">
                        <div>
                          <h4 className="font-heading text-base sm:text-lg text-foreground mb-3 font-medium">
                            🧹 Limpiezas espirituales profundas
                          </h4>
                          <p className="mb-3">
                            No solo limpiezas básicas, sino procesos profundos que incluyen:
                          </p>
                          <ul className="list-disc list-inside space-y-2 ml-4 text-sm sm:text-base">
                            <li>Limpieza de energías densas y acumuladas a lo largo del tiempo</li>
                            <li>Liberación de bloqueos espirituales que impiden el avance</li>
                            <li>Limpieza de cargas energéticas ajenas que no te pertenecen</li>
                            <li>Cierre de canales energéticos abiertos que generan vulnerabilidad</li>
                            <li>Armonización del campo espiritual y emocional</li>
                          </ul>
                          <p className="mt-3 italic text-celestial text-sm sm:text-base">
                            "Liberación, restauración, equilibrio, alineación"
                          </p>
                        </div>

                        <div>
                          <h4 className="font-heading text-base sm:text-lg text-foreground mb-3 font-medium">
                            🛡️ Retiro de influencias espirituales negativas
                          </h4>
                          <p className="mb-3">
                            Trabajo especializado en la identificación y neutralización de influencias que afectan tu bienestar:
                          </p>
                          <ul className="list-disc list-inside space-y-2 ml-4 text-sm sm:text-base">
                            <li>Disolución de energías negativas conscientes o inconscientes</li>
                            <li>Neutralización de trabajos espirituales externos</li>
                            <li>Liberación de influencias energéticas heredadas o familiares</li>
                            <li>Sanación de cargas ancestrales y generacionales</li>
                            <li>Restauración del linaje espiritual</li>
                          </ul>
                        </div>

                        <div>
                          <h4 className="font-heading text-base sm:text-lg text-foreground mb-3 font-medium">
                            🔄 Sanación de malas rachas y bloqueos repetitivos
                          </h4>
                          <p className="mb-3">
                            Cuando sientes que avanzas pero la vida no responde, suele haber bloqueos energéticos que necesitan sanación:
                          </p>
                          <ul className="list-disc list-inside space-y-2 ml-4 text-sm sm:text-base">
                            <li>Limpieza de ciclos repetitivos negativos que se repiten en tu vida</li>
                            <li>Liberación de rachas de estancamiento y falta de avance</li>
                            <li>Sanación de bloqueos específicos en áreas clave:
                              <ul className="list-[circle] list-inside ml-4 sm:ml-6 mt-2 space-y-1 text-sm sm:text-base">
                                <li>Trabajo y desarrollo profesional</li>
                                <li>Dinero y abundancia</li>
                                <li>Relaciones y vínculos</li>
                                <li>Salud emocional y bienestar</li>
                              </ul>
                            </li>
                            <li>Reapertura de caminos espirituales y materiales bloqueados</li>
                          </ul>
                          <p className="mt-3 italic text-celestial text-sm sm:text-base">
                            "Cuando una persona avanza pero la vida no responde, suele haber un bloqueo
                            energético que pide ser sanado."
                          </p>
                        </div>

                        <div>
                          <h4 className="font-heading text-base sm:text-lg text-foreground mb-3 font-medium">
                            ✨ Descubrimiento del cuadro espiritual
                          </h4>
                          <p className="mb-3">
                            Una lectura profunda que te permite comprender tu estado espiritual actual y tu camino:
                          </p>
                          <ul className="list-disc list-inside space-y-2 ml-4 text-sm sm:text-base">
                            <li>Lectura del estado espiritual actual y situación energética</li>
                            <li>Identificación de aspectos clave de tu ser:
                              <ul className="list-[circle] list-inside ml-4 sm:ml-6 mt-2 space-y-1 text-sm sm:text-base">
                                <li>Dones espirituales y talentos naturales</li>
                                <li>Sensibilidad energética y capacidades intuitivas</li>
                                <li>Bloqueos del alma que requieren atención</li>
                              </ul>
                            </li>
                            <li>Comprensión del camino espiritual personal y su propósito</li>
                            <li>Orientación sobre el propósito espiritual de vida y misión del alma</li>
                          </ul>
                          <p className="mt-3 font-medium text-foreground text-sm sm:text-base">
                            No prometo milagros, prometo claridad y guía para que puedas avanzar con consciencia.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default AboutMeSection;

