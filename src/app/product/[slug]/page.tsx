"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useParams } from "next/navigation";
import { useCart } from "@/components/CartProvider";
import { Minus, Plus, Heart, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Mock database
const PRODUCT_DB = {
  id: "p1",
  name: "SANTAL IMPERIAL",
  price: 3299,
  rating: 4.9,
  reviews: 128,
  desc: "A complex blend of rich woods, smoky leather, and soft amber that creates an atmosphere of sophisticated warmth. Hand-poured in our signature weighted glass vessel.",
  scent: "Woody & Warm",
  burnTime: "60+ Hours",
  wax: "Natural Soy & Coconut Blend",
  dimensions: "3.5\" x 4\" (9oz)",
  images: [
    "/images/living.jpg",
    "/images/bathroom.jpg",
    "/images/cozy.jpg"
  ],
  notes: {
    top: ["Bergamot", "Cardamom"],
    heart: ["Violet", "Iris", "Papyrus"],
    base: ["Sandalwood", "Leather", "Amber"]
  }
};

export default function ProductPage() {
  const params = useParams();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [activeAccordion, setActiveAccordion] = useState<string | null>("description");

  // In a real app, fetch based on params.slug
  const product = PRODUCT_DB;

  const handleAdd = () => {
    addToCart(
      {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0],
        scent: product.scent,
      },
      quantity
    );
  };

  const toggleAccordion = (section: string) => {
    setActiveAccordion(activeAccordion === section ? null : section);
  };

  return (
    <div className="pt-28 pb-20 bg-ivory text-espresso min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row gap-12 lg:gap-20">
          
          {/* Images */}
          <div className="md:w-1/2 flex flex-col-reverse md:flex-row gap-4 h-max md:sticky md:top-28">
            <div className="flex md:flex-col gap-4 overflow-x-auto md:w-20 flex-shrink-0 hide-scrollbar">
              {product.images.map((img, i) => (
                <button 
                  key={i} 
                  onClick={() => setActiveImage(i)}
                  className={`relative aspect-[3/4] w-20 flex-shrink-0 overflow-hidden border ${activeImage === i ? "border-espresso" : "border-transparent opacity-60 hover:opacity-100"}`}
                >
                  <Image src={img} alt={`Thumbnail ${i}`} fill className="object-cover" />
                </button>
              ))}
            </div>
            
            <div className="relative aspect-[3/4] w-full bg-beige overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={product.images[activeImage]}
                    alt={product.name}
                    fill
                    className="object-cover"
                    priority
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Details */}
          <div className="md:w-1/2 flex flex-col pt-4 md:pt-10">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h1 className="font-serif text-3xl md:text-5xl mb-2">{product.name}</h1>
                <div className="flex items-center gap-4 text-sm text-espresso/70 mb-4">
                  <span>₹{product.price.toLocaleString("en-IN")}</span>
                  <span>|</span>
                  <div className="flex items-center gap-1">
                    <span className="text-accent">★ {product.rating}</span>
                    <span className="underline decoration-taupe underline-offset-4 cursor-pointer hover:text-espresso">
                      ({product.reviews} reviews)
                    </span>
                  </div>
                </div>
              </div>
              <button className="p-3 border border-taupe/50 rounded-full hover:bg-beige transition-colors text-espresso/60 hover:text-espresso">
                <Heart className="w-5 h-5 stroke-[1.5]" />
              </button>
            </div>

            <p className="text-espresso/80 leading-relaxed mb-8">{product.desc}</p>
            
            <div className="flex items-center gap-4 mb-8">
              <div className="flex items-center border border-espresso/20 w-32 h-12">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="flex-1 h-full flex items-center justify-center hover:bg-beige transition-colors text-espresso/70"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="flex-1 text-center font-medium">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="flex-1 h-full flex items-center justify-center hover:bg-beige transition-colors text-espresso/70"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              
              <button 
                onClick={handleAdd}
                className="flex-1 bg-espresso text-ivory h-12 text-sm tracking-widest uppercase font-medium hover:bg-espresso/90 transition-colors"
              >
                Add To Cart — ₹{(product.price * quantity).toLocaleString("en-IN")}
              </button>
            </div>
            
            {/* Highlights */}
            <div className="grid grid-cols-2 gap-4 mb-10 py-6 border-y border-taupe/20">
              <div>
                <span className="block text-xs tracking-widest uppercase text-espresso/50 mb-1">Burn Time</span>
                <span className="text-sm font-medium">{product.burnTime}</span>
              </div>
              <div>
                <span className="block text-xs tracking-widest uppercase text-espresso/50 mb-1">Wax Blend</span>
                <span className="text-sm font-medium">{product.wax}</span>
              </div>
            </div>

            {/* Accordions */}
            <div className="space-y-4">
              
              <div className="border-b border-taupe/30 pb-4">
                <button 
                  onClick={() => toggleAccordion("notes")}
                  className="w-full flex justify-between items-center py-2 text-sm tracking-widest uppercase font-medium"
                >
                  Fragrance Notes
                  <ChevronDown className={`w-4 h-4 transition-transform ${activeAccordion === "notes" ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {activeAccordion === "notes" && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="pt-4 grid grid-cols-3 gap-4 text-sm text-espresso/70">
                        <div>
                          <span className="block font-medium text-espresso mb-1">Top</span>
                          <ul className="space-y-1">
                            {product.notes.top.map(n => <li key={n}>{n}</li>)}
                          </ul>
                        </div>
                        <div>
                          <span className="block font-medium text-espresso mb-1">Heart</span>
                          <ul className="space-y-1">
                            {product.notes.heart.map(n => <li key={n}>{n}</li>)}
                          </ul>
                        </div>
                        <div>
                          <span className="block font-medium text-espresso mb-1">Base</span>
                          <ul className="space-y-1">
                            {product.notes.base.map(n => <li key={n}>{n}</li>)}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="border-b border-taupe/30 pb-4">
                <button 
                  onClick={() => toggleAccordion("care")}
                  className="w-full flex justify-between items-center py-2 text-sm tracking-widest uppercase font-medium"
                >
                  Candle Care
                  <ChevronDown className={`w-4 h-4 transition-transform ${activeAccordion === "care" ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {activeAccordion === "care" && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="pt-4 text-sm text-espresso/70 space-y-2 leading-relaxed">
                        <p>• For the first burn, allow wax to melt to the edge of the glass.</p>
                        <p>• Trim wick to 1/4" before each use to prevent sooting.</p>
                        <p>• Never leave a burning candle unattended.</p>
                        <p>• Stop burning when only 1/4" of wax remains.</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              
              <div className="border-b border-taupe/30 pb-4">
                <button 
                  onClick={() => toggleAccordion("shipping")}
                  className="w-full flex justify-between items-center py-2 text-sm tracking-widest uppercase font-medium"
                >
                  Shipping & Returns
                  <ChevronDown className={`w-4 h-4 transition-transform ${activeAccordion === "shipping" ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {activeAccordion === "shipping" && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="pt-4 text-sm text-espresso/70 space-y-2 leading-relaxed">
                        <p>Free standard shipping on all orders over ₹999 within India.</p>
                        <p>Standard delivery takes 3-5 business days.</p>
                        <p>We accept returns of unused candles in original packaging within 14 days of delivery.</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
