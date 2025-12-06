import React from "react";
import { Check } from "lucide-react";
import { Button } from "../ui/Button.jsx";

function PricingSection() {
  const plans = [
    {
      title: "The Trim and Program",
      price: "$99",
      period: "/week",
      description: "Perfect for beginners.",
      features: [
        "Two focused 30-minute personal training sessions weekly",
        "Specialised fat loss and body toning techniques",
        "Expert nutrition guidance and meal planning",
        "Perfect for busy professionals seeking efficient workouts",
        "Includes body composition tracking and progress monitoring",
      ],
    },
    {
      title: "The Longevity Program",
      price: "$148.50",
      period: "/week",
      description: "Best for serious users.",
      popular: true,
      features: [
        "Two comprehensive 45-minute personal training sessions weekly",
        "Functional strength and cardiovascular conditioning",
        "Mobility and flexibility enhancement",
        "Ideal for sustainable health, fitness improvement and longevity",
        "Includes lifestyle coaching and stress management techniques",
      ],
    },
    {
      title: "Muscle Maximizer Program",
      price: "$198",
      period: "/week",
      description: "For muscle-focused trainees.",
      features: [
        "Two intensive 60-minute personal training sessions weekly",
        "Progressive overload & advanced compound resistance training",
        "Muscle strength & hypertrophy optimisation",
        "Custom supplement & nutrition protocols",
        "Includes strength testing & muscle gain tracking",
      ],
    },
  ];

  return (
    <section className="border-t border-border bg-card/50 py-20">
      <div className="container mx-auto px-4">
        {/* Section Heading */}
        <h2 className="mb-4 text-center text-3xl font-bold text-foreground">
          Our Personal Training <span className="text-primary">Plans</span>
        </h2>
        <p className="mx-auto mb-12 max-w-2xl text-center text-muted-foreground">
          Find the perfect plan tailored just for you.
        </p>

        {/* Pricing Cards */}
        <div className="grid gap-8 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.title}
              className={`relative rounded-2xl border p-6 shadow-[var(--shadow-elevated)] transition-shadow hover:shadow-[var(--shadow-glow)] ${
                plan.popular ? "border-primary bg-card" : "border-border bg-card"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-semibold text-primary-foreground">
                  Most Popular
                </div>
              )}

              <div className="mb-4 text-center">
                <h3 className="text-xl font-bold text-foreground">{plan.title}</h3>

                <div className="mt-2">
                  <span className="text-3xl font-bold text-primary">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>

                <p className="mt-2 text-sm text-muted-foreground">
                  {plan.description}
                </p>
              </div>

              {/* Features */}
              <ul className="mb-6 space-y-3">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Button
                variant={plan.popular ? "hero" : "outline"}
                className="w-full"
              >
                Get Started
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PricingSection;
