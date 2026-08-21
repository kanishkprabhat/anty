import React from "react";
import { Hand, Sparkles, ShieldCheck, Box } from "lucide-react";

const benefits = [
  {
    icon: <Hand className="w-6 h-6 stroke-[1]" />,
    title: "Handcrafted With Care",
  },
  {
    icon: <Sparkles className="w-6 h-6 stroke-[1]" />,
    title: "Premium Fragrances",
  },
  {
    icon: <ShieldCheck className="w-6 h-6 stroke-[1]" />,
    title: "Secure Payments",
  },
  {
    icon: <Box className="w-6 h-6 stroke-[1]" />,
    title: "Delivered With Care",
  },
];

export function TrustStrip() {
  return (
    <section className="border-b border-taupe/20 bg-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4 text-center">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex flex-col items-center gap-3">
              <div className="text-espresso/70">{benefit.icon}</div>
              <h3 className="text-xs tracking-widest uppercase text-espresso/80 font-medium">
                {benefit.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
