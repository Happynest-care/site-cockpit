import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustedBy from "@/components/TrustedBy";
import PourQui from "@/components/home/PourQui";
import CommentCaMarche from "@/components/home/CommentCaMarche";
import ModuleTabs from "@/components/ModuleTabs";
import Preuves from "@/components/home/Preuves";
import Confiance from "@/components/home/Confiance";
import Faq from "@/components/Faq";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

// Page d'accueil : 8 blocs. D'abord ce que fait Cockpit (le cœur, les modules), puis pour qui.
// Fonds alternés blanc / vert très clair ; la démo en vert nuit.
export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-white">
      <Navbar />
      {/* 1. Haut de page et logos */}
      <Hero />
      <TrustedBy />
      {/* 2. Le cœur : le vocal et l'interopérabilité */}
      <CommentCaMarche />
      {/* 3. Modules : connexion au DUI, famille, pilotage */}
      <ModuleTabs
        only={["dui", "proches", "synthese"]}
        photos={{ proches: "module-famille" }}
        autoplay={{ dui: 11000, proches: 7000, synthese: 12000 }}
        bg="bg-white"
      />
      {/* 4. Pour qui : lieux de vie d'abord, domicile en dernier */}
      <PourQui />
      {/* 5. Preuves : témoignages (dès 3 validés) et chiffres sourcés */}
      <Preuves />
      {/* 6. Confiance : données et déploiement */}
      <Confiance />
      {/* 7. FAQ (blanc) et 8. rappel (vert nuit) */}
      <Faq bg="bg-white" />
      <FinalCTA />
      <Footer />
    </main>
  );
}
