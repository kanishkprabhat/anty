"use client";

import React, { useState, useEffect } from "react";
import { Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const reviews = [
  {
    id: 1,
    text: "The Santal Imperial candle completely changed the atmosphere of my living room. It's warm, sophisticated, and burns incredibly evenly. Absolutely worth it.",
    author: "Elena M.",
  },
  {
    id: 2,
    text: "I've tried many luxury candles, but the fragrance throw on these is unmatched. Even unlit, the Midnight Jasmine fills the room subtly.",
    author: "Sarah K.",
  },
  {
    id: 3,
    text: "Beautiful packaging, exceptional quality. I bought the Essential Oil set as a gift and ended up keeping one for myself. The calm mood it sets is perfect.",
    author: "David L.",
  },
];

export function Reviews() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % reviews.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 bg-ivory text-espresso border-y border-taupe/20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-serif text-3xl mb-12">KIND WORDS</h2>
        
        <div className="relative h-48 md:h-40 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
              className="absolute w-full"
            >
              <div className="flex justify-center gap-1 mb-6 text-accent">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current stroke-current" />
                ))}
              </div>
              <p className="font-serif text-xl md:text-2xl italic leading-relaxed mb-6 text-espresso/90">
                "{reviews[current].text}"
              </p>
              <span className="text-xs tracking-widest uppercase font-medium text-espresso/60">
                — {reviews[current].author}
              </span>
            </motion.div>
          </AnimatePresence>
        </div>
        
        <div className="flex justify-center gap-2 mt-8">
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-2 h-2 rounded-full transition-colors ${
                i === current ? "bg-espresso" : "bg-taupe/50"
              }`}
              aria-label={`Go to review ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
