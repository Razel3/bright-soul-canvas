import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import LanguageSelector from "@/components/LanguageSelector";
import logoPlaceholder from "@/assets/logo-placeholder.svg";
import { getWhatsAppUrl } from "@/lib/consts";

interface NavigationProps {
  transparent?: boolean;
}

const Navigation = ({ transparent = false }: NavigationProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { name: t('navigation.home'), href: "/" },
    { name: t('navigation.services'), href: "/servicios" },
    { name: t('navigation.about'), href: "/sobre-mi" },
  ];

  const handleLinkClick = (href: string) => {
    // Cerrar el menú móvil si está abierto
    setIsOpen(false);
    
    // Si ya estamos en la misma ruta, hacer scroll al inicio
    if (location.pathname === href) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      // Si es una ruta diferente, navegar y luego hacer scroll al inicio
      navigate(href);
      // Usar setTimeout para asegurar que el scroll ocurra después de la navegación
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 100);
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      transparent 
        ? 'bg-transparent backdrop-blur-none border-b border-transparent' 
        : 'bg-background backdrop-blur-md border-b border-border/50'
    }`}>
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-16">
          {/* Logo - Easily replaceable PNG/SVG */}
          <Link 
            to="/" 
            className="flex items-center gap-2 md:gap-3 group"
            onClick={() => handleLinkClick("/")}
          >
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
              {t('navigation.logo')}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className={`transition-colors font-body text-sm tracking-wide cursor-pointer ${
                  transparent 
                    ? 'text-white/90 hover:text-white' 
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="ml-2">
              <LanguageSelector transparent={transparent} />
            </div>
            <Button variant="hero" size="sm" asChild className="text-sm">
              <a href={getWhatsAppUrl()}>{t('navigation.bookConsultation')}</a>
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
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className={`transition-colors font-body py-2 cursor-pointer ${
                    transparent 
                      ? 'text-white/90 hover:text-white' 
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-2">
                <LanguageSelector transparent={transparent} />
              </div>
              <Button variant="hero" size="sm" asChild className="mt-2 text-sm">
                <a href={getWhatsAppUrl()}>{t('navigation.bookConsultation')}</a>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
