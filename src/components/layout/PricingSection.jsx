import React from "react";
import { PricingCard } from '../PricingCard.jsx';

function PricingSection() {
  return (
    <section className="py-20 bg-background -mt-19">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h1 className="text-4xl font-bold text-foreground mb-2">
        Our Personal Training plans
        </h1>
        <p className="text-foreground/70 mb-12">
          Find the perfect plan tailored just for you.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <PricingCard
            title="The Trim and Program"
            price="$99"
            description="Perfect for beginners."
            features={[
             " Two focused 30-minute personal training sessions weekly",
              "Specialised fat loss and body toning techniques",
              "Expert nutrition guidance and meal planning",
              "Perfect for busy professionals seeking efficient workouts",
              "Includes body composition tracking and progress monitoring",
            ]}
          />

          <PricingCard
            title="The Longevity Program"
            price="$148.50"
            description="Best for serious users."
            isPopular={true}
            features={[
             " Two comprehensive 45-minute personal training sessions weekly",
"Functional strength and cardiovascular conditioning",
"Mobility and flexibility enhancement",
"Ideal for sustainable health, fitness improvement and longevity",
"Includes lifestyle coaching and stress management techniques",
            ]}
          />

          <PricingCard
            title="Muscle Maximizer Program"

            price="$198"
            description="For enterprises and teams."
            features={[
             "Two intensive 60-minute personal training sessions weekly",
"Progressive overload and advanced compound resistance training",
"Muscle strength and growth optimisation strategies",
"Custom supplement and nutrition protocols",
"Includes strength testing and muscle gain tracking"
            ]}
          />
        </div>
      </div>
    </section>
  );
}
export default PricingSection;