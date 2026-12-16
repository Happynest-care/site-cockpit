import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustedBy from "@/components/TrustedBy";
import PourQui from "@/components/home/PourQui";
import Pourquoi from "@/components/home/Pourquoi";
import VocalDemo from "@/components/VocalDemo";
import VideoSection from "@/components/VideoSection";
import Traceability from "@/components/Traceability";
import ModuleTabs from "@/components/ModuleTabs";
import Options from "@/components/Options";
import KeyFacts from "@/components/KeyFacts";
import Security from "@/components/Security";
import Integrations from "@/components/Integrations";
import Onboarding from "@/components/Onboarding";
import Faq from "@/components/Faq";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-white">
      <Navbar />
      {/* 1. Haut de page et logos */}
      <Hero />
      <TrustedBy />
      {/* 2. Pour qui */}
      <PourQui />
      {/* 3. Pourquoi */}
      <Pourquoi />
      {/* Blocs encore à refondre */}
      <VocalDemo />
      <VideoSection />
      <Traceability />
      <ModuleTabs />
      <Options />
      <KeyFacts />
      <Security />
      <Integrations />
      <Onboarding />
      <Faq />
      <FinalCTA />
      <Footer />
    </main>
  );
}
