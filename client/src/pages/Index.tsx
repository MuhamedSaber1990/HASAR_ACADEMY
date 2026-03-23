import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import PillarsSection from "@/components/landing/PillarsSection";
import AudienceSection from "@/components/landing/AudienceSection";
import ReputationSection from "@/components/landing/ReputationSection";
import CtaSection from "@/components/landing/CtaSection";
import Footer from "@/components/landing/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <PillarsSection />
      <AudienceSection />
      <ReputationSection />
      <CtaSection />
      <Footer />
    </div>
  );
};

export default Index;
