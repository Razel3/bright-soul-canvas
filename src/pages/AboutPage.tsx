import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import AboutHeroSection from "@/sections/AboutHeroSection";
import WhoWeAreSection from "@/sections/WhoWeAreSection";
import ValuesSection from "@/sections/ValuesSection";
import AboutMeSection from "@/sections/AboutMeSection";
import FAQSection from "@/sections/FAQSection";
import EthicsSection from "@/sections/EthicsSection";
import ContactSection from "@/sections/ContactSection";
import ClosingMessageSection from "@/sections/ClosingMessageSection";
import { useState, useEffect } from "react";

const AboutPage = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navigation transparent={!isScrolled} />
      <AboutHeroSection />
      <WhoWeAreSection />
      <ValuesSection />
      <AboutMeSection />
      <FAQSection />
      <EthicsSection />
      <ContactSection />
      <ClosingMessageSection />
      <Footer />
    </div>
  );
};

export default AboutPage;
