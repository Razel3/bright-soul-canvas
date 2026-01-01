import { Link } from "react-router-dom";
import { Sparkles, Mail, Phone, MapPin, Heart } from "lucide-react";
import { useTranslation } from "react-i18next";
import CTASection from "@/sections/CTASection";
import { getContactLinks, EMAIL_ADDRESS } from "@/lib/consts";

const Footer = () => {
  const { t } = useTranslation();
  
  return (
    <>
      <CTASection />
      <footer className="bg-cream-dark border-t border-border">
      <div className="container mx-auto px-4 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-primary" />
              </div>
              <span className="font-heading text-xl font-semibold text-foreground">
                {t('navigation.logo')}
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {t('footer.description')}
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-heading text-lg font-semibold text-foreground">
              {t('footer.links')}
            </h4>
            <nav className="flex flex-col gap-2">
              <Link to="/" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                {t('footer.home')}
              </Link>
              <Link to="/servicios" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                {t('footer.services')}
              </Link>
              <Link to="/sobre-mi" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                {t('footer.about')}
              </Link>
              <Link to="/sobre-mi#faq" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                {t('footer.faq')}
              </Link>
            </nav>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-heading text-lg font-semibold text-foreground">
              {t('footer.contactTitle')}
            </h4>
            <div className="space-y-3">
              {getContactLinks().map((link) => {
                const IconComponent = link.icon === 'Mail' ? Mail : link.icon === 'Phone' ? Phone : null;
                if (!IconComponent) return null;
                
                return (
                  <a 
                    key={link.label}
                    href={link.url} 
                    className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm"
                  >
                    <IconComponent className="w-4 h-4" />
                    {link.label === 'Email' ? EMAIL_ADDRESS : link.label}
                  </a>
                );
              })}
              <div className="flex items-center gap-2 text-muted-foreground text-sm">
                <MapPin className="w-4 h-4" />
                {t('footer.international')}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-border/50">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
            <p className="text-muted-foreground text-sm">
              © {new Date().getFullYear()} {t('navigation.logo')}. {t('footer.copyright')}
            </p>
            <p className="text-muted-foreground text-sm flex items-center gap-1">
              {t('footer.madeWith')} <Heart className="w-4 h-4 text-primary" /> {t('footer.andLight')}
            </p>
          </div>
        </div>
      </div>
    </footer>
    </>
  );
};

export default Footer;
