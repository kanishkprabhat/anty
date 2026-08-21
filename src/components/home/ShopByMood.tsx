import React from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

const moods = [
  {
    name: "CALM",
    desc: "For slow evenings and quiet moments.",
    img: "/images/hero.jpg",
  },
  {
    name: "ENERGIZE",
    desc: "Fresh scents for a brighter space.",
    img: "/images/signature.jpg",
  },
  {
    name: "ROMANCE",
    desc: "Warm, intimate fragrances.",
    img: "/images/sculpted.jpg",
  },
  {
    name: "COZY",
    desc: "Comforting scents for staying in.",
    img: "/images/spa.jpg",
  },
  {
    name: "ESCAPE",
    desc: "Transport yourself somewhere else.",
    img: "/images/living.jpg",
  }
];

export function ShopByMood() {
  return (
    <section className="py-20 md:py-32 bg-ivory text-espresso">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-3xl md:text-5xl mb-12 md:mb-20 text-center">WHAT MOOD ARE YOU CREATING?</h2>
        
        <div className="flex flex-col md:flex-row h-auto md:h-[60vh] lg:h-[70vh] gap-4">
          {moods.map((mood, index) => (
            <Link 
              key={index} 
              href={`/shop?mood=${mood.name.toLowerCase()}`}
              className={cn(
                "group relative overflow-hidden h-[30vh] md:h-full flex-1 transition-all duration-700 ease-in-out cursor-pointer",
                "hover:flex-[1.5] md:hover:flex-[2]"
              )}
            >
              <div className="absolute inset-0 bg-espresso/40 group-hover:bg-espresso/20 transition-colors duration-700 z-10" />
              <Image
                src={mood.img}
                alt={mood.name}
                fill
                className="object-cover transition-transform duration-1000 scale-100 group-hover:scale-110"
              />
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-6 text-center text-ivory">
                <h3 className="font-serif text-2xl md:text-3xl tracking-widest mb-3 opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500">
                  {mood.name}
                </h3>
                <p className="text-sm font-light tracking-wide opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                  {mood.desc}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
