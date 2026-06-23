import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProblemTransformation from "@/components/ProblemTransformation";
import ProductEcosystem from "@/components/ProductEcosystem";
import AIRiskIntelligence from "@/components/AIRiskIntelligence";
import ProductTour from "@/components/ProductTour";
import MigrationEngine from "@/components/MigrationEngine";
import TrustSecurity from "@/components/TrustSecurity";
import GlobalSupport from "@/components/GlobalSupport";
import CtaBanner from "@/components/CtaBanner";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <ProblemTransformation />
      <ProductEcosystem />
      <AIRiskIntelligence />
      <ProductTour />
      <MigrationEngine />
      <TrustSecurity />
      <GlobalSupport />
      <CtaBanner />
      <Footer />
    </main>
  );
}
