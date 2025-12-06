import React from "react";
import { Button } from "../ui/Button.jsx"; 
import { Check } from "lucide-react";
export function PricingCard({
  title,
  price,
  description,
  features = [],
  isPopular = false,
}) {
  return (
    <div
      className={`
        relative flex flex-col p-8 rounded-2xl backdrop-blur-xl border 
        border-white/10 shadow-xl transition-all 
        bg-[hsl(var(--card))]/40 
        hover:bg-[hsl(var(--card))]/60 
        hover:shadow-[0_0_25px_var(--shadow-glow)]
        hover:-translate-y-1
      `}
    >
      {/* POPULAR Badge */}
      {isPopular && (
        <span className="absolute top-4 right-4 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
          Popular
        </span>
      )}

      {/* Title */}
      <h2 className="text-2xl font-semibold text-foreground mb-2">{title}</h2>

      {/* Price */}
      <p className="text-4xl font-bold text-primary mb-2">
        {price}
        <span className="text-sm text-foreground/80 font-normal"> /Week</span>
      </p>

      {/* Description */}
      <p className="text-foreground/70 text-sm mb-6">{description}</p>

      {/* Features */}
      <ul className="space-y-3 mb-5">
  {features.map((item, index) => (
    <li key={index} className="flex gap-2 text-foreground/80">
      <Check className="text-primary" size={24} />
      <span>{item}</span>
    </li>
  ))}
</ul>


      {/* Button */}
      <Button
        variant={isPopular ? "hero" : "default"}
        size="lg"
        className="w-full"
      >
        Get Started
      </Button>
    </div>
  );
}
export default PricingCard;