// src/pages/PersonalTraining.jsx
import React from "react";
import AboutCoach from "../components/layout/AboutCoach.jsx";
import PricingSection from "../components/layout/PricingSection.jsx";

export default function PersonalTraining() {
  return (
    <div>
      
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold">Personal Training</h1>
        </div>
      </section>
      <AboutCoach />
      <PricingSection />
    </div>
  );
}
