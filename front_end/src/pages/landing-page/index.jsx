import React, { useEffect } from "react";
import Header from "../../components/ui/Header";
import FloatingCTA from "../../components/ui/FloatingCTA";
import AuthModal from "../../components/ui/AuthModal";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import FeaturesSection from "./components/FeaturesSection";
import BenefitsSection from "./components/BenefitsSection";
import TestimonialsSection from "./components/TestimonialsSection";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";

const LandingPage = () => {
  useEffect(() => {
    // Set page title
    document.title =
      "HealthMate - Your AI-Powered Health Companion | Track, Understand, and Improve Your Wellbeing";

    // Add meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription?.setAttribute(
        "content",
        "HealthMate is your AI-powered health companion to track, understand, and improve your wellbeing. Get personalized health insights and make informed wellness decisions."
      );
    }

    // Smooth scrolling for the entire page
    document.documentElement.style.scrollBehavior = "smooth";

    // Add structured data for SEO
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "HealthMate AI Health Companion",
      description:
        "Your AI-Powered Health Companion — Track, Understand, and Improve Your Wellbeing",
      applicationCategory: "HealthApplication",
      operatingSystem: "Web, iOS, Android",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        ratingCount: "25000",
      },
    };

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.text = JSON.stringify(structuredData);
    document.head?.appendChild(script);

    // Cleanup function
    return () => {
      document.documentElement.style.scrollBehavior = "auto";
      const existingScript = document.querySelector(
        'script[type="application/ld+json"]'
      );
      if (existingScript) {
        document.head?.removeChild(existingScript);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50">
      {/* Navigation */}
      <Header />

      {/* Main Content */}
      <main>
        <HeroSection />
        <AboutSection />
        <FeaturesSection />
        <BenefitsSection />
        <TestimonialsSection />
        <CTASection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Elements */}
      <FloatingCTA />
      <AuthModal />
    </div>
  );
};

export default LandingPage;
