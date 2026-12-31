import { useLayoutEffect } from "react";
import { MotionConfig } from "motion/react";
import { Navbar } from "./components/navbar";
import { HeroSection } from "./components/hero-section";
import { PortfolioSection } from "./components/portfolio-section";
import { ProcessSection } from "./components/process-section";
import { WhySection } from "./components/why-section";
import { PricingSection } from "./components/pricing-section";
import { FaqSection } from "./components/faq-section";
import { FooterSection } from "./components/footer-section";
import { ErrorBoundary } from "./components/error-boundary";
import { StackItem } from "./components/section-stack";

export default function App() {
  // The app has replaced the static fallback; drop the pre-mount cover that
  // public/boot.js put on the document so the ink page background returns.
  // A deep link (#faq, #pricing, ...) is re-applied here because the browser
  // resolved the hash against the fallback markup, which React just replaced.
  useLayoutEffect(() => {
    document.documentElement.classList.remove("js-boot");

    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const target = document.getElementById(id);
    if (!target) return;

    target.scrollIntoView({ behavior: "instant", block: "start" });

    // The display and body fonts can finish loading a moment later and nudge
    // the layout by a few pixels. Re-align once they are in, unless the
    // visitor has already scrolled somewhere else in the meantime.
    let alignedAt = window.scrollY;
    let movedByVisitor = false;
    const onScroll = () => {
      if (Math.abs(window.scrollY - alignedAt) > 2) movedByVisitor = true;
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const realign = () => {
      if (movedByVisitor) return;
      target.scrollIntoView({ behavior: "instant", block: "start" });
      alignedAt = window.scrollY;
    };
    Promise.all([
      document.fonts.load('1em "Coconat"'),
      document.fonts.load('1em "Manrope"'),
    ])
      .catch(() => [])
      .then(() => document.fonts.ready)
      .then(() => requestAnimationFrame(realign));

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
          <StackItem id="hero" order={1} first flow>
            <HeroSection />
          </StackItem>
        </ErrorBoundary>
        <ErrorBoundary>
          <StackItem id="work" order={2} base>
            <PortfolioSection />
          </StackItem>
        </ErrorBoundary>
        <ErrorBoundary>
          <StackItem id="process" order={3}>
            <ProcessSection />
          </StackItem>
        </ErrorBoundary>
        <ErrorBoundary>
          <StackItem id="why" order={4}>
            <WhySection />
          </StackItem>
        </ErrorBoundary>
        <ErrorBoundary>
          <StackItem id="pricing" order={5}>
            <PricingSection />
          </StackItem>
        </ErrorBoundary>
        <ErrorBoundary>
          <StackItem id="faq" order={6}>
            <FaqSection />
          </StackItem>
        </ErrorBoundary>
      </main>

      <ErrorBoundary>
        <StackItem id="contact" order={7} last>
          <FooterSection />
        </StackItem>
      </ErrorBoundary>
    </MotionConfig>
  );
}
