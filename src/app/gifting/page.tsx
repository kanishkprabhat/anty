import React from "react";
import Image from "next/image";
import Link from "next/link";
import { GiftingFeature } from "@/components/home/GiftingFeature";

export default function GiftingPage() {
  return (
    <div className="pt-20 bg-ivory text-espresso min-h-screen">
      <GiftingFeature />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-beige p-12 text-center flex flex-col justify-center">
            <h3 className="font-serif text-3xl mb-4">Corporate Gifting</h3>
            <p className="text-espresso/70 mb-8 max-w-sm mx-auto">
              Elevate your corporate gifting with our premium, customizable candle sets. Perfect for clients and employees.
            </p>
            <Link href="/contact" className="text-xs tracking-widest uppercase font-medium border-b border-espresso/30 pb-1 mx-auto hover:border-espresso transition-colors">
              Enquire Now
            </Link>
          </div>
          <div className="bg-beige p-12 text-center flex flex-col justify-center">
            <h3 className="font-serif text-3xl mb-4">Wedding Favours</h3>
            <p className="text-espresso/70 mb-8 max-w-sm mx-auto">
              Share your love with bespoke, beautifully packaged miniature candles for your guests.
            </p>
            <Link href="/contact" className="text-xs tracking-widest uppercase font-medium border-b border-espresso/30 pb-1 mx-auto hover:border-espresso transition-colors">
              Request Brochure
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
