import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustedBy from "@/components/TrustedBy";
import PourQui from "@/components/home/PourQui";
import Pourquoi from "@/components/home/Pourquoi";
import CommentCaMarche from "@/components/home/CommentCaMarche";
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
      {/* 4. Comment ça marche */}
      <CommentCaMarche />
      {/* Blocs encore à refondre */}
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
