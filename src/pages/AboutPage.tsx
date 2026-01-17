import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import AboutHeroSection from "@/sections/AboutHeroSection";
import ValuesSection from "@/sections/ValuesSection";
import AboutMeSection from "@/sections/AboutMeSection";
import FAQSection from "@/sections/FAQSection";
import EthicsSection from "@/sections/EthicsSection";
import ContactSection from "@/sections/ContactSection";
import ClosingMessageSection from "@/sections/ClosingMessageSection";
import { useState, useEffect } from "react";

const AboutPage = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const baseUrl = "https://innersoulbright.com";

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Inner Soul Bright",
    "description": "Acompañamiento espiritual y energético basado en la espiritualidad universal, con respeto por todas las creencias y caminos.",
    "url": `${baseUrl}/sobre-mi`,
    "jobTitle": "Spiritual Medium & Energy Healer",
    "knowsAbout": ["Espiritualidad Universal", "Limpieza Energética", "Protección Espiritual", "Guía Espiritual", "Meditación"]
  };

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Sobre Mí | Inner Soul Bright - Acompañamiento Espiritual"
        description="Conoce más sobre Inner Soul Bright: un espacio de luz y claridad para acompañamiento espiritual y energético. Espiritualidad universal basada en respeto, luz y responsabilidad."
        keywords="espiritualidad universal, guía espiritual, medium espiritual, sanación energética, acompañamiento espiritual, sobre inner soul bright"
        canonicalUrl={`${baseUrl}/sobre-mi`}
        jsonLd={personJsonLd}
      />
      <Navigation transparent={!isScrolled} />
      <AboutHeroSection />
      <AboutMeSection />

      <ValuesSection />
      <EthicsSection />
      <ContactSection />

      <FAQSection />

      <ClosingMessageSection />
      <Footer />
    </div>
  );
};

export default AboutPage;
