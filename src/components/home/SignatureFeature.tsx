"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/CartProvider";

const signature = {
  id: "sig1",
  name: "SANTAL IMPERIAL",
  desc: "Our most coveted fragrance. A complex blend of rich woods, smoky leather, and soft amber that creates an atmosphere of sophisticated warmth.",
  price: 3299,
  notes: {
    top: ["Bergamot", "Cardamom"],
    heart: ["Violet", "Iris", "Papyrus"],
    base: ["Sandalwood", "Leather", "Amber"]
  },
  image: "/images/bathroom.jpg"
};

export function SignatureFeature() {
  const { addToCart } = useCart();

  return (
    <section className="bg-espresso text-ivory py-20 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-xs tracking-widest uppercase font-medium text-accent">The Signature</span>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <div className="order-2 lg:order-1 flex flex-col justify-center">
            <h2 className="font-serif text-4xl md:text-5xl lg:text-7xl mb-6">{signature.name}</h2>
            <p className="text-ivory/70 text-lg mb-10 max-w-md font-light leading-relaxed">
              {signature.desc}
            </p>
            
            <div className="grid grid-cols-3 gap-4 mb-12">
              <div>
                <h4 className="text-xs tracking-widest uppercase text-ivory/50 mb-2">Top Notes</h4>
                <ul className="text-sm font-medium space-y-1">
                  {signature.notes.top.map((note) => <li key={note}>{note}</li>)}
                </ul>
              </div>
              <div>
                <h4 className="text-xs tracking-widest uppercase text-ivory/50 mb-2">Heart Notes</h4>
                <ul className="text-sm font-medium space-y-1">
                  {signature.notes.heart.map((note) => <li key={note}>{note}</li>)}
                </ul>
              </div>
              <div>
                <h4 className="text-xs tracking-widest uppercase text-ivory/50 mb-2">Base Notes</h4>
                <ul className="text-sm font-medium space-y-1">
                  {signature.notes.base.map((note) => <li key={note}>{note}</li>)}
                </ul>
              </div>
            </div>
            
            <div className="flex items-center gap-6">
              <span className="font-serif text-3xl">₹{signature.price.toLocaleString("en-IN")}</span>
              <div className="flex gap-4 flex-1">
                <button 
                  onClick={() => addToCart({
                    id: signature.id,
                    name: signature.name,
                    price: signature.price,
                    image: signature.image,
                    scent: "Woody & Warm"
                  }, 1)}
                  className="flex-1 bg-ivory text-espresso py-4 text-sm tracking-widest uppercase font-medium hover:bg-ivory/90 transition-colors"
                >
                  Add To Cart
                </button>
                <Link 
                  href={`/product/${signature.id}`} 
                  className="flex-1 border border-ivory text-ivory py-4 text-sm tracking-widest uppercase font-medium hover:bg-ivory/10 transition-colors text-center"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
          
          <div className="order-1 lg:order-2 relative">
            <div className="aspect-[4/5] relative bg-taupe/20 w-full md:w-4/5 mx-auto lg:ml-auto lg:mr-0 z-10">
              <Image
                src={signature.image}
                alt={signature.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute top-1/2 -translate-y-1/2 -left-12 lg:-left-24 font-serif text-[120px] lg:text-[180px] text-ivory/5 whitespace-nowrap -rotate-90 origin-center pointer-events-none z-0">
              NOOR&amp;WICK
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
