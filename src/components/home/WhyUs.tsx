import React from "react";
import { Droplet, Wind, Flame, Infinity } from "lucide-react";

const features = [
  {
    icon: <Droplet className="w-8 h-8 stroke-[1]" />,
    title: "NATURAL WAX",
    desc: "Premium soy and coconut wax blend selected for a clean, beautiful, and even burn."
  },
  {
    icon: <Wind className="w-8 h-8 stroke-[1]" />,
    title: "FINE FRAGRANCES",
    desc: "Thoughtfully developed fragrance profiles created with master perfumers."
  },
  {
    icon: <Flame className="w-8 h-8 stroke-[1]" />,
    title: "SMALL-BATCH CRAFT",
    desc: "Every single candle receives meticulous human attention to detail."
  },
  {
    icon: <Infinity className="w-8 h-8 stroke-[1]" />,
    title: "DESIGNED TO LAST",
    desc: "Made to create a lasting sensory experience that lingers in your space."
  }
];

export function WhyUs() {
  return (
    <section className="py-20 md:py-32 bg-beige text-espresso">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 md:mb-24">
          <h2 className="font-serif text-3xl md:text-5xl">MADE WITH INTENTION</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-center text-center max-w-sm mx-auto">
              <div className="mb-6 text-espresso/80">{feature.icon}</div>
              <h3 className="text-sm tracking-widest uppercase font-medium mb-4">{feature.title}</h3>
              <p className="text-espresso/70 text-sm leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
