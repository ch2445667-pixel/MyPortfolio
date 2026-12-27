import { useState } from "react";
import { HeroSection } from "./components/hero-section";
import { CaseStudySection } from "./components/case-study-section";
import { PortfolioSection } from "./components/portfolio-section";
import { ProcessSection } from "./components/process-section";
import { PackagingSection } from "./components/packaging-section";
import { ContactSection } from "./components/contact-section";
import { FooterSection } from "./components/footer-section";
import Preloader from "./components/Preloader";

export default function App() {
  const [showContent, setShowContent] = useState(false);

  return (
    <>
      <Preloader onComplete={() => setShowContent(true)} />
      {showContent && (
        <div className="size-full relative">
          <HeroSection />
          <CaseStudySection />
          <PortfolioSection />
          <ProcessSection />
          <PackagingSection />
          <ContactSection />
          <FooterSection />
        </div>
      )}
    </>
  );
}