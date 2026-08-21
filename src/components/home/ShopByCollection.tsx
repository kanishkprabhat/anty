import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const collections = [
  {
    name: "Signature Scented Candles",
    desc: "Everyday elevated fragrance.",
    img: "/images/living.jpg",
    href: "/collections/signature"
  },
  {
    name: "Sculpted Statement Candles",
    desc: "Artistic forms for modern spaces.",
    img: "/images/bathroom.jpg",
    href: "/collections/sculpted"
  },
  {
    name: "Essential Oil Candles",
    desc: "Pure, natural aromatherapy.",
    img: "/images/cozy.jpg",
    href: "/collections/essential"
  },
  {
    name: "Luxe Travel Candles",
    desc: "Take your glow anywhere.",
    img: "/images/energize.jpg",
    href: "/collections/travel"
  }
];

export function ShopByCollection() {
  return (
    <section className="py-20 md:py-32 bg-ivory text-espresso">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 md:mb-24">
          <h2 className="font-serif text-3xl md:text-5xl mb-4">FIND YOUR PERFECT GLOW</h2>
          <p className="text-espresso/70 max-w-2xl mx-auto">
            From everyday rituals to statement pieces, discover a candle for every mood.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {collections.map((collection, index) => (
            <Link key={index} href={collection.href} className="group flex flex-col block overflow-hidden">
              <div className="relative aspect-[4/5] md:aspect-[3/4] w-full bg-beige mb-6 overflow-hidden">
                <Image
                  src={collection.img}
                  alt={collection.name}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <h3 className="font-serif text-2xl mb-2 group-hover:text-accent transition-colors">
                {collection.name}
              </h3>
              <p className="text-espresso/60 mb-4">{collection.desc}</p>
              <span className="text-xs tracking-widest uppercase font-medium flex items-center gap-2 group-hover:text-accent transition-colors">
                Explore Collection <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
