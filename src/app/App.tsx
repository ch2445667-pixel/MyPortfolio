import { MotionConfig } from "motion/react";
import { Navbar } from "./components/navbar";
import { HeroSection } from "./components/hero-section";
import { PortfolioSection } from "./components/portfolio-section";
import { ProcessSection } from "./components/process-section";
import { WhySection } from "./components/why-section";
import { FaqSection } from "./components/faq-section";
import { ContactSection } from "./components/contact-section";
import { FooterSection } from "./components/footer-section";
import { ErrorBoundary } from "./components/error-boundary";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <ErrorBoundary>
        <Navbar />
      </ErrorBoundary>

      <main id="main" tabIndex={-1}>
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
      </main>

      <ErrorBoundary>
        <FooterSection />
      </ErrorBoundary>
    </MotionConfig>
  );
}
