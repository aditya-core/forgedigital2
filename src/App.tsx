import { Component, useEffect, type ErrorInfo, type ReactNode } from "react";
import { useReveal, useParallax, useSmoothAnchors, useInteractions } from "./hooks/useMotion";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Community from "./components/Community";
import Products from "./components/Products";
import Pricing, { Faq } from "./components/Pricing";
import Quote from "./components/Quote";
import Footer from "./components/Footer";
import { BackToTop, ToastHost } from "./components/Widgets";

class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError(): { failed: boolean } {
    return { failed: true };
  }
  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error("Forge Digital UI error:", error, info);
  }
  render(): ReactNode {
    if (!this.state.failed) return this.props.children;
    return (
      <div
        role="alert"
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "20px",
          padding: "24px",
          textAlign: "center",
          background: "#05060B",
          color: "#F5F3FF",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <p style={{ color: "#D8CCFF", letterSpacing: "0.24em", textTransform: "uppercase", fontSize: 12 }}>Something went wrong</p>
        <h1 style={{ fontSize: 32, fontWeight: 500 }}>This page could not be displayed.</h1>
        <button
          type="button"
          onClick={() => window.location.reload()}
          style={{
            padding: "14px 28px",
            borderRadius: 999,
            background: "linear-gradient(135deg, #6D28D9, #A855F7)",
            color: "#fff",
            font: "500 15px system-ui, sans-serif",
            cursor: "pointer",
          }}
        >
          Reload page
        </button>
      </div>
    );
  }
}

export default function App(): React.JSX.Element {
  useSmoothAnchors();
  useReveal();
  useParallax();
  useInteractions();

  useEffect(() => {
    const id = requestAnimationFrame(() => document.documentElement.classList.add("is-loaded"));
    return () => {
      cancelAnimationFrame(id);
      document.documentElement.classList.remove("is-loaded");
    };
  }, []);

  return (
    <ErrorBoundary>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Community />
        <Products />
        <Pricing />
        <Faq />
        <Quote />
      </main>
      <Footer />
      <BackToTop />
      <ToastHost />
    </ErrorBoundary>
  );
}

/* Flags the document after first paint so the header settles into place. */
