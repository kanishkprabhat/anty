"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Mail, MessageCircle } from "lucide-react";

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);

export function Footer() {
  return (
    <footer className="bg-espresso text-ivory">
      {/* Newsletter Section */}
      <div className="border-b border-ivory/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 text-center">
          <h2 className="font-serif text-3xl md:text-4xl mb-4 text-ivory">
            MAKE ROOM FOR A LITTLE GLOW
          </h2>
          <p className="text-ivory/70 max-w-xl mx-auto mb-10 text-sm md:text-base">
            Join our list for new launches, limited collections, gifting ideas and exclusive offers.
          </p>
          <form className="flex max-w-md mx-auto border-b border-ivory/30 pb-2 group focus-within:border-accent transition-colors">
            <input
              type="email"
              placeholder="Your email address"
              className="bg-transparent flex-1 outline-none text-ivory placeholder:text-ivory/40 text-sm"
              required
            />
            <button
              type="submit"
              className="text-xs tracking-widest uppercase font-medium hover:text-accent transition-colors flex items-center gap-2"
            >
              Join the List <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8">
          <div>
            <h3 className="text-xs tracking-widest uppercase mb-6 text-ivory/50 font-semibold">Shop</h3>
            <ul className="space-y-4 text-sm">
              <li><Link href="/shop" className="hover:text-accent transition-colors">All Candles</Link></li>
              <li><Link href="/collections/bestsellers" className="hover:text-accent transition-colors">Bestsellers</Link></li>
              <li><Link href="/collections/new" className="hover:text-accent transition-colors">New Arrivals</Link></li>
              <li><Link href="/gifting" className="hover:text-accent transition-colors">Gift Sets</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xs tracking-widest uppercase mb-6 text-ivory/50 font-semibold">Collections</h3>
            <ul className="space-y-4 text-sm">
              <li><Link href="/collections/signature" className="hover:text-accent transition-colors">Signature</Link></li>
              <li><Link href="/collections/sculpted" className="hover:text-accent transition-colors">Sculpted</Link></li>
              <li><Link href="/collections/essential-oils" className="hover:text-accent transition-colors">Essential Oils</Link></li>
              <li><Link href="/collections/travel" className="hover:text-accent transition-colors">Travel</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xs tracking-widest uppercase mb-6 text-ivory/50 font-semibold">Help</h3>
            <ul className="space-y-4 text-sm">
              <li><Link href="/contact" className="hover:text-accent transition-colors">Contact</Link></li>
              <li><Link href="/faq" className="hover:text-accent transition-colors">FAQs</Link></li>
              <li><Link href="/shipping" className="hover:text-accent transition-colors">Shipping</Link></li>
              <li><Link href="/returns" className="hover:text-accent transition-colors">Returns</Link></li>
              <li><Link href="/candle-care" className="hover:text-accent transition-colors">Candle Care</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xs tracking-widest uppercase mb-6 text-ivory/50 font-semibold">About</h3>
            <ul className="space-y-4 text-sm">
              <li><Link href="/about" className="hover:text-accent transition-colors">Our Story</Link></li>
              <li><Link href="/journal" className="hover:text-accent transition-colors">Journal</Link></li>
            </ul>
            <div className="flex gap-4 mt-8">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                <InstagramIcon />
              </a>
              <a href="https://whatsapp.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                <MessageCircle className="w-5 h-5 stroke-[1.5]" />
              </a>
              <a href="mailto:hello@example.com" className="hover:text-accent transition-colors">
                <Mail className="w-5 h-5 stroke-[1.5]" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-ivory/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-ivory/50">
          <p>© {new Date().getFullYear()} NOOR&amp;WICK. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="hover:text-ivory transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-ivory transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
