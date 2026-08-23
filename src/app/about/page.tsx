import React from "react";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="pt-28 pb-20 bg-ivory text-espresso min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
        <h1 className="font-serif text-4xl md:text-6xl mb-6">OUR STORY</h1>
        <p className="text-lg md:text-xl text-espresso/70 font-light max-w-2xl mx-auto">
          Born from a desire to create moments of pause in a fast-paced world.
        </p>
      </div>

      <div className="relative h-[50vh] md:h-[70vh] mb-20 w-full max-w-7xl mx-auto">
        <Image
          src="/images/hero.jpg"
          alt="Noor&Wick Studio"
          fill
          className="object-cover"
        />
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 text-center md:text-left">
        <div>
          <h2 className="font-serif text-3xl mb-4">The Beginning</h2>
          <p className="text-espresso/70 leading-relaxed">
            Noor&amp;Wick was founded with a simple philosophy: everyday rituals should feel luxurious. 
            We noticed a gap in the market for home fragrance that combined masterful perfumery, 
            sustainable practices, and a minimalist design aesthetic that elevates any space.
          </p>
        </div>
        
        <div>
          <h2 className="font-serif text-3xl mb-4">Our Craft</h2>
          <p className="text-espresso/70 leading-relaxed mb-4">
            Every candle is hand-poured in small batches in our studio. We use a proprietary blend 
            of natural soy and coconut waxes, ensuring a clean, even, and long-lasting burn.
          </p>
          <p className="text-espresso/70 leading-relaxed">
            Our fragrances are developed in collaboration with master perfumers, using both fine 
            synthetic notes for stability and rare essential oils for depth. The result is a complex, 
            multi-layered scent experience.
          </p>
        </div>
      </div>
    </div>
  );
}
