import {useEffect}from "react";
import AboutCoach from "../components/layout/AboutCoach.jsx";
import PricingSection from "../components/layout/PricingSection.jsx";

export default function PersonalTraining() {
  useEffect(() => {
    document.title = "Personal Training | Discipline Fitness Coach";
  }, []);
  
  return (
    <div>
      <section className="-mt-12">
      <AboutCoach />
      <PricingSection />
      </section>
    </div>
  );
}
