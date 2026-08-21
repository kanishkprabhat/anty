import React from "react";
import Image from "next/image";

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);

const posts = [
  "/images/cozy.jpg",
  "/images/energize.jpg",
  "/images/hero.jpg",
  "/images/signature.jpg",
  "/images/sculpted.jpg",
  "/images/spa.jpg",
];

export function SocialProof() {
  return (
    <section className="py-20 bg-ivory">
      <div className="text-center mb-12">
        <h2 className="font-serif text-3xl mb-2">FOLLOW THE GLOW</h2>
        <a 
          href="https://instagram.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-sm tracking-widest uppercase text-espresso/60 hover:text-accent transition-colors"
        >
          @LUMIERE_CANDLES
        </a>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
        {posts.map((post, i) => (
          <a 
            key={i}
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer" 
            className="relative aspect-square group block overflow-hidden"
          >
            <Image
              src={post}
              alt={`Instagram post ${i + 1}`}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-espresso/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <InstagramIcon className="w-8 h-8 text-ivory" />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
