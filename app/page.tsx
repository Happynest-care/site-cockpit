import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustedBy from "@/components/TrustedBy";
import PourQui from "@/components/home/PourQui";
import Pourquoi from "@/components/home/Pourquoi";
import CommentCaMarche from "@/components/home/CommentCaMarche";
import ModuleTabs from "@/components/ModuleTabs";
import Preuves from "@/components/home/Preuves";
import Confiance from "@/components/home/Confiance";
import Faq from "@/components/Faq";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import { modules } from "@/lib/content";

// Page d'accueil : 8 blocs (voir docs/plan-refonte.md).
// Fonds alternés blanc / vert très clair ; la démo en vert nuit.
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
      {/* 5. Modules : Points de vigilance (plans d'action inclus), Famille, Pilotage */}
      <ModuleTabs
        only={["vigilance", "proches", "synthese"]}
        photos={{ proches: "module-famille" }}
        footnote={modules.footnote}
        bg="bg-white"
      />
      {/* 6. Preuves : témoignages (dès 3 validés) et chiffres sourcés */}
      <Preuves />
      {/* 7. Confiance : données, intégrations, déploiement */}
      <Confiance />
      {/* 8. FAQ (blanc) et démo (vert nuit) */}
      <Faq bg="bg-white" />
      <FinalCTA />
      <Footer />
    </main>
  );
}
