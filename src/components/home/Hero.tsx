"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image Placeholder */}
      <div className="absolute inset-0 bg-taupe/20">
        <Image
          src="/images/cozy.jpg"
          alt="Luxury Candle in beautiful home setting"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-espresso/30" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl text-ivory tracking-wider mb-6 leading-tight"
        >
          LIGHT YOUR <br className="hidden md:block" /> EVERYDAY
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-ivory/90 text-lg md:text-xl font-light mb-10 max-w-xl mx-auto tracking-wide"
        >
          Handcrafted candles designed to make ordinary moments feel a little more beautiful.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
        >
          <Link 
            href="/shop" 
            className="px-8 py-4 bg-ivory text-espresso text-sm tracking-widest uppercase font-medium hover:bg-ivory/90 transition-colors w-full sm:w-auto text-center"
          >
            Shop Candles
          </Link>
          <Link 
            href="/collections" 
            className="px-8 py-4 border border-ivory text-ivory text-sm tracking-widest uppercase font-medium hover:bg-ivory/10 transition-colors w-full sm:w-auto text-center"
          >
            Explore Collections
          </Link>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
      >
        <div className="w-[1px] h-16 bg-ivory/30 relative overflow-hidden">
          <motion.div 
            animate={{ y: [0, 64, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="absolute top-0 w-full h-1/2 bg-ivory"
          />
        </div>
      </motion.div>
    </section>
  );
}
