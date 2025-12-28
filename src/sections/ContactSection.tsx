import { Button } from "@/components/ui/button";
import { ArrowRight, Mail, Phone, MapPin, Clock, Globe, Sparkles } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contacto" className="py-20 bg-background scroll-mt-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center space-y-4 mb-12">
            <span className="text-primary font-body text-sm uppercase tracking-widest">
              Contacto
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-light text-foreground">
              Reserva tu <span className="text-gradient-dual font-medium">Consulta</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-card border border-border">
                <h3 className="font-heading text-xl font-medium text-foreground mb-4">
                  Información de Consulta
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Clock className="w-5 h-5 text-celestial" />
                    <span>Duración: 60-90 minutos aprox.</span>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Globe className="w-5 h-5 text-celestial" />
                    <span>Modalidad: Online o Presencial</span>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <MapPin className="w-5 h-5 text-celestial" />
                    <span>Atención Internacional</span>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-celestial-light/30 border border-celestial/20">
                <h3 className="font-heading text-xl font-medium text-foreground mb-4">
                  Para Reservar
                </h3>
                <p className="text-muted-foreground mb-4">
                  Envíanos un mensaje con tu nombre, zona horaria y una breve descripción de lo que te gustaría trabajar.
                </p>
                <div className="space-y-3">
                  <a
                    href="mailto:hello@innersoulbright.com"
                    className="flex items-center gap-3 p-4 rounded-xl bg-background border border-border hover:border-celestial/30 transition-colors"
                  >
                    <Mail className="w-5 h-5 text-celestial" />
                    <span className="text-foreground">hello@innersoulbright.com</span>
                  </a>
                  <a
                    href="https://wa.me/1234567890"
                    className="flex items-center gap-3 p-4 rounded-xl bg-background border border-border hover:border-celestial/30 transition-colors"
                  >
                    <Phone className="w-5 h-5 text-celestial" />
                    <span className="text-foreground">WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-celestial/20 flex flex-col text-center relative overflow-hidden min-h-[500px]">
              {/* Background Image - Full */}
              <div className="absolute inset-0">
                <img
                  src="/about/contacto.jpg"
                  alt=""
                  className="w-full h-full object-cover object-center"
                />
              </div>
              {/* Gradient overlay from transparent to white at bottom */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/20 to-white z-0" />
              
              {/* Content */}
              <div className="relative z-10 flex flex-col h-full min-h-[500px]">
                {/* Title section - over image */}
                <div className="flex-1 flex items-start justify-center pt-8 px-8">
                  <h3 className="font-heading text-2xl text-gold font-medium">
                    ¿Tienes dudas?
                  </h3>
                </div>
                
                {/* Text and button section */}
                <div className="px-8 pb-8 pt-4">
                  <p className="text-gray-700 text-bold mb-6">
                    Si no estás seguro/a de si este servicio es para ti, escríbenos y evaluaremos tu caso sin compromiso.
                  </p>
                  <Button variant="hero" size="lg" asChild>
                    <a href="mailto:hello@innersoulbright.com">
                      Escríbenos
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

