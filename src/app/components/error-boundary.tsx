import { Component, type ReactNode } from "react";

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
        <section className="w-full px-6 py-24 text-center" style={{ backgroundColor: "#3F1C1A" }}>
          <p style={{ color: "#E5E1D4", fontFamily: "'Manrope', sans-serif" }}>
            This section could not be displayed. Please refresh the page.
          </p>
        </section>
      );
    }
    return this.props.children;
  }
}
