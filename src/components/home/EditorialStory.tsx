import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function EditorialStory() {
  return (
    <section className="bg-beige overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-2">
        <div className="relative aspect-square md:aspect-auto md:h-full w-full">
          <Image
            src="/images/living.jpg"
            alt="Candle in a modern living space"
            fill
            className="object-cover"
          />
        </div>
        <div className="flex flex-col justify-center p-8 sm:p-16 lg:p-24 bg-beige text-espresso">
          <span className="text-xs tracking-widest uppercase mb-4 text-espresso/60 font-medium">The Craft</span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-8 leading-tight">
            MORE THAN <br /> A CANDLE
          </h2>
          <p className="text-xl font-serif text-espresso/80 italic mb-6">
            "Created for slow mornings, late-night conversations, quiet evenings and everything in between."
          </p>
          <p className="text-espresso/70 leading-relaxed mb-10 max-w-md text-sm md:text-base">
            We believe that a scent has the power to transform a room into a sanctuary. 
            Noor&amp;Wick combines masterful perfumery, sustainable craftsmanship, and minimalist 
            design to create objects that belong naturally in beautiful, intentional spaces. 
            Every candle is hand-poured in small batches using only the finest natural ingredients.
          </p>
          <Link 
            href="/about" 
            className="text-xs tracking-widest uppercase font-medium hover:text-accent transition-colors flex items-center gap-2 w-max pb-1 border-b border-espresso/30 hover:border-accent"
          >
            Our Story <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
