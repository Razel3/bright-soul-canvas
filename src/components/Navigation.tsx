import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import logoPlaceholder from "@/assets/logo-placeholder.svg";
import { getWhatsAppUrl } from "@/lib/consts";

interface NavigationProps {
  transparent?: boolean;
}

const Navigation = ({ transparent = false }: NavigationProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Inicio", href: "/" },
    { name: "Servicios", href: "/servicios" },
    { name: "Sobre Mí", href: "/sobre-mi" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      transparent 
        ? 'bg-transparent backdrop-blur-none border-b border-transparent' 
        : 'bg-background backdrop-blur-md border-b border-border/50'
    }`}>
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-16">
          {/* Logo - Easily replaceable PNG/SVG */}
          <Link to="/" className="flex items-center gap-2 md:gap-3 group">
            <img 
              src={logoPlaceholder} 
              alt="Inner Soul Bright Logo" 
              className={`w-10 h-10 md:w-10 md:h-10 group-hover:scale-105 transition-transform ${
                transparent ? 'brightness-0 invert' : ''
              }`}
            />
            <span className={`font-heading text-lg md:text-xl font-semibold transition-colors ${
              transparent ? 'text-white' : 'text-foreground'
            }`}>
              Inner Soul Bright
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={`transition-colors font-body text-sm tracking-wide ${
                  transparent 
                    ? 'text-white/90 hover:text-white' 
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Button variant="hero" size="sm" asChild className="text-sm">
              <a href={getWhatsAppUrl()}>Reservar Consulta</a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X className={`w-6 h-6 ${transparent ? 'text-white' : 'text-foreground'}`} />
            ) : (
              <Menu className={`w-6 h-6 ${transparent ? 'text-white' : 'text-foreground'}`} />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className={`md:hidden py-4 animate-fade-up ${
            transparent ? 'border-t border-white/20' : 'border-t border-border/50'
          }`}>
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`transition-colors font-body py-2 ${
                    transparent 
                      ? 'text-white/90 hover:text-white' 
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Button variant="hero" size="sm" asChild className="mt-2 text-sm">
                <a href={getWhatsAppUrl()}>Reservar Consulta</a>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
