import React from "react";
import Image from "next/image";
import Link from "next/link";

const articles = [
  {
    title: "The Art of Layering Fragrances in Your Home",
    category: "Guides",
    img: "/images/signature.jpg"
  },
  {
    title: "Behind the Scent: Santal Imperial",
    category: "Behind the Scenes",
    img: "/images/sculpted.jpg"
  },
  {
    title: "How to properly care for your wooden wick candle",
    category: "Care",
    img: "/images/spa.jpg"
  }
];

export default function JournalPage() {
  return (
    <div className="pt-28 pb-20 bg-ivory text-espresso min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="font-serif text-4xl md:text-5xl mb-4">THE JOURNAL</h1>
          <p className="text-espresso/70">Stories, guides, and inspiration.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {articles.map((article, index) => (
            <Link key={index} href="#" className="group block">
              <div className="relative aspect-square w-full bg-beige mb-6 overflow-hidden">
                <Image
                  src={article.img}
                  alt={article.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <span className="text-xs tracking-widest uppercase text-accent mb-2 block">{article.category}</span>
              <h3 className="font-serif text-2xl group-hover:text-accent transition-colors">{article.title}</h3>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
