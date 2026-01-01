import { Button } from "@/components/ui/button";
import { ArrowRight, Mail, Phone, MapPin, Clock, Globe, Sparkles } from "lucide-react";
import { useTranslation } from "react-i18next";
import { getContactLinks, EMAIL_ADDRESS, getWhatsAppUrl } from "@/lib/consts";

const ContactSection = () => {
  const { t } = useTranslation();
  
  return (
    <section id="contacto" className="py-16 sm:py-20 md:py-24 bg-background scroll-mt-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center space-y-4 mb-12 md:mb-16">
            <span className="text-primary font-body text-sm uppercase tracking-widest">
              {t('contact.badge')}
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-light text-foreground">
              {t('contact.title')} <span className="text-primary font-medium">{t('contact.titleHighlight')}</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            <div className="space-y-6">
              <div className="p-4 sm:p-6 rounded-2xl bg-card border border-border">
                <h3 className="font-heading text-xl font-medium text-foreground mb-4">
                  {t('contact.consultationInfo.title')}
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-sm sm:text-base text-muted-foreground">
                    <Clock className="w-5 h-5 text-celestial" />
                    <span>{t('contact.consultationInfo.duration')}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm sm:text-base text-muted-foreground">
                    <Globe className="w-5 h-5 text-celestial" />
                    <span>{t('contact.consultationInfo.modality')}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm sm:text-base text-muted-foreground">
                    <MapPin className="w-5 h-5 text-celestial" />
                    <span>{t('contact.consultationInfo.international')}</span>
                  </div>
                </div>
              </div>

              <div className="p-4 sm:p-6 rounded-2xl bg-celestial-light/30 border border-celestial/20">
                <h3 className="font-heading text-xl font-medium text-foreground mb-4">
                  {t('contact.booking.title')}
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground mb-4 leading-relaxed">
                  {t('contact.booking.description')}
                </p>
                <div className="space-y-3">
                  {getContactLinks().map((link) => {
                    const IconComponent = link.icon === 'Mail' ? Mail : link.icon === 'Phone' ? Phone : null;
                    if (!IconComponent) return null;
                    
                    return (
                      <a
                        key={link.label}
                        href={link.url}
                        className="flex items-center gap-3 p-4 rounded-xl bg-background border border-border hover:border-celestial/30 transition-colors"
                      >
                        <IconComponent className="w-5 h-5 text-celestial" />
                        <span className="text-sm sm:text-base text-foreground">{link.label === 'Email' ? EMAIL_ADDRESS : link.label}</span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-celestial/20 flex flex-col text-center relative overflow-hidden min-h-[400px] sm:min-h-[500px]">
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
              <div className="relative z-10 flex flex-col h-full min-h-[400px] sm:min-h-[500px]">
                {/* Title section - over image */}
                <div className="flex-1 flex items-start justify-center pt-6 sm:pt-8 px-4 sm:px-8">
                  <h3 className="font-heading text-2xl text-gold font-medium">
                    {t('contact.doubt.title')}
                  </h3>
                </div>
                
                {/* Text and button section */}
                <div className="px-4 sm:px-8 pb-6 sm:pb-8 pt-4">
                  <p className="text-sm sm:text-base text-gray-700 mb-6 leading-relaxed">
                    {t('contact.doubt.description')}
                  </p>
                  <Button variant="hero" size="lg" asChild>
                    <a href={getWhatsAppUrl()}>
                      {t('contact.doubt.button')}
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

