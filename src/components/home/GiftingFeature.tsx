import React from "react";
import Image from "next/image";
import Link from "next/link";

export function GiftingFeature() {
  return (
    <section className="bg-ivory text-espresso py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative h-[60vh] md:h-[70vh] flex items-center justify-center overflow-hidden">
          <Image
            src="/images/bathroom.jpg"
            alt="Luxury candle gift box"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-espresso/40" />
          
          <div className="relative z-10 text-center max-w-2xl px-6">
            <h2 className="font-serif text-4xl md:text-6xl text-ivory mb-6 tracking-wide">
              THE ART OF GIVING
            </h2>
            <p className="text-ivory/90 text-lg md:text-xl font-light mb-10 leading-relaxed">
              Thoughtful candles for birthdays, housewarmings, celebrations and the moments that deserve something special.
            </p>
            <Link 
              href="/gifting" 
              className="inline-block px-10 py-4 bg-ivory text-espresso text-sm tracking-widest uppercase font-medium hover:bg-ivory/90 transition-colors"
            >
              Shop Gifts
            </Link>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mt-12 md:mt-16 text-center">
          <div className="border-t border-espresso/20 pt-6">
            <h4 className="font-serif text-xl mb-2">Gift Sets</h4>
            <p className="text-sm text-espresso/60">Curated collections</p>
          </div>
          <div className="border-t border-espresso/20 pt-6">
            <h4 className="font-serif text-xl mb-2">Personalised</h4>
            <p className="text-sm text-espresso/60">Make it theirs</p>
          </div>
          <div className="border-t border-espresso/20 pt-6">
            <h4 className="font-serif text-xl mb-2">Festive</h4>
            <p className="text-sm text-espresso/60">Seasonal hampers</p>
          </div>
          <div className="border-t border-espresso/20 pt-6">
            <h4 className="font-serif text-xl mb-2">Corporate</h4>
            <p className="text-sm text-espresso/60">Client gifting</p>
          </div>
        </div>
      </div>
    </section>
  );
}
