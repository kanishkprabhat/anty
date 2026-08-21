import React from "react";
import Image from "next/image";

const gallery = [
  { img: "/images/energize.jpg", title: "Living Room" },
  { img: "/images/hero.jpg", title: "Bedroom" },
  { img: "/images/signature.jpg", title: "Bathroom" },
  { img: "/images/sculpted.jpg", title: "Dining Table" },
  { img: "/images/spa.jpg", title: "Reading Corner" },
];

export function LifestyleGallery() {
  return (
    <section className="py-20 md:py-32 bg-ivory text-espresso overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center">
        <h2 className="font-serif text-3xl md:text-5xl">BRING THE GLOW HOME</h2>
      </div>

      <div className="flex overflow-x-auto gap-4 md:gap-8 pb-12 px-4 sm:px-6 lg:px-8 snap-x snap-mandatory hide-scrollbar">
        {gallery.map((item, index) => (
          <div 
            key={index} 
            className={`relative flex-none snap-center group cursor-pointer 
              ${index % 2 === 0 ? "w-[70vw] md:w-[40vw] aspect-square" : "w-[60vw] md:w-[30vw] aspect-[3/4]"}`}
          >
            <Image
              src={item.img}
              alt={item.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-espresso/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute bottom-6 left-6 text-ivory opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-4 group-hover:translate-y-0">
              <span className="text-sm tracking-widest uppercase font-medium">{item.title}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
