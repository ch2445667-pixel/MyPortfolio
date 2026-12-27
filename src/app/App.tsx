import { useState } from "react";
import { HeroSection } from "./components/hero-section";
import { PortfolioSection } from "./components/portfolio-section";
import { ProcessSection } from "./components/process-section";
import { WhySection } from "./components/why-section";
import { FaqSection } from "./components/faq-section";
import { ContactSection } from "./components/contact-section";
import { FooterSection } from "./components/footer-section";
import { ErrorBoundary } from "./components/error-boundary";
import Preloader from "./components/Preloader";

export default function App() {
  const [showContent, setShowContent] = useState(false);

  return (
    <>
      <Preloader onComplete={() => setShowContent(true)} />
      {showContent && (
        <div className="size-full relative">
          <ErrorBoundary>
            <HeroSection />
          </ErrorBoundary>
          <ErrorBoundary>
            <PortfolioSection />
          </ErrorBoundary>
          <ErrorBoundary>
            <ProcessSection />
          </ErrorBoundary>
          <ErrorBoundary>
            <WhySection />
          </ErrorBoundary>
          <ErrorBoundary>
            <FaqSection />
          </ErrorBoundary>
          <ErrorBoundary>
            <ContactSection />
          </ErrorBoundary>
          <ErrorBoundary>
            <FooterSection />
          </ErrorBoundary>
        </div>
      )}
    </>
  );
}
