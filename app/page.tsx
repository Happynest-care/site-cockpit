import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustedBy from "@/components/TrustedBy";
import PourQui from "@/components/home/PourQui";
import VocalDemo from "@/components/VocalDemo";
import VideoSection from "@/components/VideoSection";
import Traceability from "@/components/Traceability";
import ModuleTabs from "@/components/ModuleTabs";
import Options from "@/components/Options";
import KeyFacts from "@/components/KeyFacts";
import ProofTimeline from "@/components/ProofTimeline";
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
      <Hero />
      <TrustedBy />
      {/* Pour qui : SAAD, SSIAD, lieux de vie */}
      <PourQui />
      {/* Le cœur : le CR vocal */}
      <VocalDemo />
      <VideoSection />
      <Traceability />
      {/* Ce que l'on en fait */}
      <ModuleTabs />
      <ProofTimeline />
      <Options />
      <KeyFacts />
      {/* Confiance */}
      <Security />
      <Integrations />
      <Onboarding />
      <Faq />
      <FinalCTA />
      <Footer />
    </main>
  );
}
