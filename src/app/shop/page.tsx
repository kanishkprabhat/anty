"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, Filter, ChevronDown } from "lucide-react";
import { useCart } from "@/components/CartProvider";

const ALL_PRODUCTS = [
  { id: "p1", name: "Santal & Amber", price: 2499, scent: "Woody & Warm", mood: "cozy", image: "/images/energize.jpg" },
  { id: "p2", name: "Fig & Vetiver", price: 2299, scent: "Earthy & Fresh", mood: "energize", image: "/images/hero.jpg" },
  { id: "p3", name: "Midnight Jasmine", price: 2699, scent: "Floral & Intimate", mood: "romance", image: "/images/signature.jpg" },
  { id: "p4", name: "Roasted Espresso", price: 2199, scent: "Rich & Comforting", mood: "cozy", image: "/images/sculpted.jpg" },
  { id: "p5", name: "Bergamot & Basil", price: 2499, scent: "Citrus & Herbaceous", mood: "energize", image: "/images/spa.jpg" },
  { id: "p6", name: "Lavender & Cedar", price: 2399, scent: "Herbal & Calming", mood: "calm", image: "/images/living.jpg" },
  { id: "sig1", name: "Santal Imperial", price: 3299, scent: "Woody & Warm", mood: "escape", image: "/images/bathroom.jpg" },
  { id: "p7", name: "Rose & Oud", price: 2899, scent: "Floral & Smoky", mood: "romance", image: "/images/cozy.jpg" },
];

const CATEGORIES = ["All", "Signature", "Sculpted", "Essential Oils", "Travel"];
const MOODS = ["All", "Calm", "Energize", "Romance", "Cozy", "Escape"];

export default function Shop() {
  const { addToCart } = useCart();
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeMood, setActiveMood] = useState("All");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const filteredProducts = ALL_PRODUCTS.filter((p) => {
    if (activeMood !== "All" && p.mood !== activeMood.toLowerCase()) return false;
    return true; // We're keeping it simple for the demo
  });

  return (
    <div className="pt-28 pb-20 bg-ivory text-espresso min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-serif text-4xl md:text-5xl mb-4">SHOP ALL CANDLES</h1>
          <p className="text-espresso/70">Find your signature scent.</p>
        </div>
        
        {/* Mobile Filter Toggle */}
        <div className="md:hidden flex justify-between items-center mb-6 py-4 border-y border-taupe/20">
          <button 
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className="flex items-center gap-2 text-sm tracking-widest uppercase font-medium"
          >
            <Filter className="w-4 h-4" /> Filters
          </button>
          <span className="text-sm">{filteredProducts.length} Products</span>
        </div>

        <div className="flex flex-col md:flex-row gap-12">
          
          {/* Sidebar */}
          <aside className={`md:w-64 flex-shrink-0 ${isFilterOpen ? "block" : "hidden"} md:block`}>
            <div className="sticky top-32 space-y-10">
              
              <div>
                <h3 className="text-xs tracking-widest uppercase font-medium mb-4 pb-2 border-b border-taupe/20">
                  Category
                </h3>
                <ul className="space-y-3">
                  {CATEGORIES.map((cat) => (
                    <li key={cat}>
                      <button 
                        onClick={() => setActiveCategory(cat)}
                        className={`text-sm hover:text-accent transition-colors ${activeCategory === cat ? "text-accent font-medium" : "text-espresso/70"}`}
                      >
                        {cat}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs tracking-widest uppercase font-medium mb-4 pb-2 border-b border-taupe/20">
                  Mood
                </h3>
                <ul className="space-y-3">
                  {MOODS.map((mood) => (
                    <li key={mood}>
                      <button 
                        onClick={() => setActiveMood(mood)}
                        className={`text-sm hover:text-accent transition-colors ${activeMood === mood ? "text-accent font-medium" : "text-espresso/70"}`}
                      >
                        {mood}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="hidden md:flex justify-between items-center mb-8 pb-4 border-b border-taupe/20">
              <span className="text-sm text-espresso/70">{filteredProducts.length} Products</span>
              <button className="flex items-center gap-2 text-sm text-espresso/70 hover:text-espresso transition-colors">
                Sort by: Featured <ChevronDown className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-x-8 md:gap-y-12">
              {filteredProducts.map((product) => (
                <div key={product.id} className="group relative">
                  <Link href={`/product/${product.id}`} className="block relative aspect-[3/4] bg-beige mb-4 overflow-hidden">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    
                    <button 
                      className="absolute top-4 right-4 p-2 bg-ivory/80 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:text-accent z-10"
                      onClick={(e) => {
                        e.preventDefault();
                      }}
                    >
                      <Heart className="w-4 h-4 stroke-[1.5]" />
                    </button>
                    
                    <div className="absolute bottom-0 inset-x-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-10">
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
            
            {filteredProducts.length === 0 && (
              <div className="text-center py-20 text-espresso/60">
                No products found matching your filters.
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
