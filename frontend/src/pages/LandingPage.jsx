import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import BentoGrid from "../components/BentoGrid";
import CoursesSection from "../components/CoursesSection";
import UniversitiesSection from "../components/UniversitiesSection";
import TestimonialsSection from "../components/TestimonialsSection";
import CTASection from "../components/CTASection";
import Footer from "../components/Footer";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-brand-surface">
      <Navbar />
      <main>
        <Hero />
        <BentoGrid />
        <CoursesSection />
        <UniversitiesSection />
        <TestimonialsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
