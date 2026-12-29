import { Component, type ReactNode } from "react";
import { COLORS, CONTACT, FONTS } from "../tokens";

/**
 * Keeps one broken section from unmounting the entire page.
 * Without this, a runtime error in any section blanks the whole site.
 */
export class ErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.error("Section failed to render:", error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <section
          role="alert"
          className="on-dark w-full px-6 py-20 text-center"
          style={{
            backgroundColor: COLORS.gradientTo,
            backgroundImage: `linear-gradient(135deg, ${COLORS.gradientFrom}, ${COLORS.gradientTo})`,
            color: COLORS.white,
            fontFamily: FONTS.body,
          }}
        >
          <p className="mx-auto max-w-[52ch] text-[0.98rem] leading-[1.5]">
            This section couldn&apos;t load. Refresh the page, or email{" "}
            <a
              href={`mailto:${CONTACT.email}`}
              className="font-semibold underline underline-offset-4"
              style={{ color: COLORS.white }}
            >
              {CONTACT.email}
            </a>
            .
          </p>
        </section>
      );
    }
    return this.props.children;
  }
}
