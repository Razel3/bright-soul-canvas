import { Link } from "react-router-dom";
import { Sparkles, Mail, Phone, MapPin, Heart } from "lucide-react";
import CTASection from "@/sections/CTASection";

const Footer = () => {
  return (
    <>
      <CTASection />
      <footer className="bg-cream-dark border-t border-border">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-primary" />
              </div>
              <span className="font-heading text-xl font-semibold text-foreground">
                Inner Soul Bright
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Acompañamiento espiritual, limpieza energética y guía del alma para volver a tu centro con claridad, paz y protección.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-heading text-lg font-semibold text-foreground">
              Enlaces
            </h4>
            <nav className="flex flex-col gap-2">
              <Link to="/" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                Inicio
              </Link>
              <Link to="/servicios" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                Servicios
              </Link>
              <Link to="/sobre-nosotros" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                Sobre Nosotros
              </Link>
              <Link to="/sobre-nosotros#faq" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                Preguntas Frecuentes
              </Link>
            </nav>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-heading text-lg font-semibold text-foreground">
              Contacto
            </h4>
            <div className="space-y-3">
              <a href="mailto:hello@innersoulbright.com" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm">
                <Mail className="w-4 h-4" />
                hello@innersoulbright.com
              </a>
              <a href="https://wa.me/1234567890" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm">
                <Phone className="w-4 h-4" />
                WhatsApp
              </a>
              <div className="flex items-center gap-2 text-muted-foreground text-sm">
                <MapPin className="w-4 h-4" />
                Atención Internacional
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-border/50">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
            <p className="text-muted-foreground text-sm">
              © {new Date().getFullYear()} Inner Soul Bright. Todos los derechos reservados.
            </p>
            <p className="text-muted-foreground text-sm flex items-center gap-1">
              Hecho con <Heart className="w-4 h-4 text-primary" /> y luz
            </p>
          </div>
        </div>
      </div>
    </footer>
    </>
  );
};

export default Footer;
