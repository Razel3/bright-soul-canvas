import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import HeroSection2 from "@/sections/HeroSection2";
import AboutSection from "@/sections/AboutSection";
import ServicesSection from "@/sections/ServicesSection";
import WhyChooseUsSection from "@/sections/WhyChooseUsSection";
import PhilosophySection from "@/sections/PhilosophySection";
import CTASection from "@/sections/CTASection";

const Index = () => {
  const baseUrl = "https://innersoulbright.com";
  
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Inner Soul Bright",
    "description": "Acompañamiento espiritual, limpieza energética y guía del alma para volver a tu centro con claridad, paz y protección. Espiritualidad universal.",
    "url": baseUrl,
    "logo": `${baseUrl}/logo1.png`,
    "sameAs": [],
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "Customer Service",
      "availableLanguage": ["Spanish", "English", "French", "German", "Portuguese"]
    }
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Inner Soul Bright",
    "url": baseUrl,
    "description": "Sanación espiritual, meditación y acompañamiento energético para una vida equilibrada"
  };

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Inner Soul Bright | Sanación Espiritual y Meditación"
        description="Acompañamiento espiritual, limpieza energética y guía del alma para volver a tu centro con claridad, paz y protección. Espiritualidad universal basada en respeto y luz."
        keywords="sanación espiritual, meditación, acompañamiento energético, limpieza energética, protección espiritual, espiritualidad universal"
        canonicalUrl={baseUrl}
        jsonLd={[jsonLd, websiteJsonLd]}
      />
      <Navigation />
      <HeroSection2 />
      <AboutSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <PhilosophySection />
      <Footer />
    </div>
  );
};

export default Index;
