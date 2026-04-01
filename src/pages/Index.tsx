import { useState } from "react";
import Navbar from "@/components/portfolio/Navbar";
import HeroSection from "@/components/portfolio/HeroSection";
import AboutSection from "@/components/portfolio/AboutSection";
import SkillsSection from "@/components/portfolio/SkillsSection";
import Footer from "@/components/portfolio/Footer";
import IntroAnimation from "@/components/portfolio/IntroAnimation";
import SoundToggle from "@/components/portfolio/SoundToggle";
import CustomCursor from "@/components/portfolio/CustomCursor";
import ParticleBackground from "@/components/portfolio/ParticleBackground";
import { SoundProvider } from "@/contexts/SoundContext";

const Index = () => {
  const [introComplete, setIntroComplete] = useState(false);

  return (
    <SoundProvider>
      <div className="min-h-screen bg-background scroll-smooth relative">
        <CustomCursor />
        <ParticleBackground />
        {!introComplete && <IntroAnimation onComplete={() => setIntroComplete(true)} />}
        <Navbar />
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <Footer />
        <SoundToggle />
      </div>
    </SoundProvider>
  );
};

export default Index;
