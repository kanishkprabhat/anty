"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, ChevronLeft, ChevronRight } from "lucide-react";
import { useCart } from "@/components/CartProvider";

const products = [
  {
    id: "p1",
    name: "Santal & Amber",
    price: 2499,
    scent: "Woody & Warm",
    image: "/images/energize.jpg",
    rating: 5,
  },
  {
    id: "p2",
    name: "Fig & Vetiver",
    price: 2299,
    scent: "Earthy & Fresh",
    image: "/images/hero.jpg",
    rating: 4.8,
  },
  {
    id: "p3",
    name: "Midnight Jasmine",
    price: 2699,
    scent: "Floral & Intimate",
    image: "/images/signature.jpg",
    rating: 4.9,
  },
  {
    id: "p4",
    name: "Roasted Espresso",
    price: 2199,
    scent: "Rich & Comforting",
    image: "/images/sculpted.jpg",
    rating: 4.7,
  },
  {
    id: "p5",
    name: "Bergamot & Basil",
    price: 2499,
    scent: "Citrus & Herbaceous",
    image: "/images/spa.jpg",
    rating: 5,
  }
];

export function Bestsellers() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { addToCart } = useCart();

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === "left" 
        ? scrollLeft - clientWidth / 2 
        : scrollLeft + clientWidth / 2;
      
      scrollRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  return (
    <section className="py-20 md:py-32 bg-ivory text-espresso overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 flex justify-between items-end">
        <div>
          <h2 className="font-serif text-3xl md:text-4xl mb-2">THE ONES EVERYONE LOVES</h2>
          <p className="text-espresso/70">Our most coveted fragrances.</p>
        </div>
        <div className="hidden md:flex gap-4">
          <button 
            onClick={() => scroll("left")}
            className="p-3 border border-taupe/50 rounded-full hover:bg-beige transition-colors"
          >
            <ChevronLeft className="w-5 h-5 stroke-[1.5]" />
          </button>
          <button 
            onClick={() => scroll("right")}
            className="p-3 border border-taupe/50 rounded-full hover:bg-beige transition-colors"
          >
            <ChevronRight className="w-5 h-5 stroke-[1.5]" />
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pl-4 sm:pl-6 lg:px-8">
        <div 
          ref={scrollRef}
          className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory hide-scrollbar pr-4 md:pr-0"
        >
          {products.map((product) => (
            <div key={product.id} className="min-w-[280px] md:min-w-[320px] lg:min-w-[360px] snap-start group cursor-pointer relative">
              <Link href={`/product/${product.id}`} className="block relative aspect-[4/5] bg-beige mb-4 overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                
                <button 
                  className="absolute top-4 right-4 p-2 bg-ivory/80 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:text-accent"
                  onClick={(e) => {
                    e.preventDefault();
                    // Wishlist logic here
                  }}
                >
                  <Heart className="w-4 h-4 stroke-[1.5]" />
                </button>
                
                <div className="absolute bottom-0 inset-x-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <button 
                    onClick={(e) => {
                      e.preventDefault();
                      addToCart(product);
                    }}
                    className="w-full bg-ivory text-espresso py-3 text-xs tracking-widest uppercase font-medium hover:bg-espresso hover:text-ivory transition-colors shadow-lg"
                  >
                    Quick Add
                  </button>
                </div>
              </Link>
              
              <Link href={`/product/${product.id}`} className="block">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-serif text-lg">{product.name}</h3>
                  <span className="font-medium text-sm">₹{product.price.toLocaleString("en-IN")}</span>
                </div>
                <p className="text-espresso/60 text-sm">{product.scent}</p>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
