import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import HeroSection2 from "@/sections/HeroSection2";
import AboutSection from "@/sections/AboutSection";
import ServicesSection from "@/sections/ServicesSection";
import WhyChooseUsSection from "@/sections/WhyChooseUsSection";
import PhilosophySection from "@/sections/PhilosophySection";
import CTASection from "@/sections/CTASection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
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
