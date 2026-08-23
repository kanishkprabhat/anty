"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, User, Heart, ShoppingBag, Menu, X } from "lucide-react";
import { useCart } from "./CartProvider";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const ANNOUNCEMENTS = [
  "FREE SHIPPING ON ORDERS ABOVE ₹999",
  "10% OFF YOUR FIRST ORDER",
  "HANDCRAFTED IN SMALL BATCHES",
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [announcementIndex, setAnnouncementIndex] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { cartCount, setIsCartOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setAnnouncementIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: "Shop", href: "/shop" },
    { name: "Collections", href: "/collections" },
    { name: "Gifting", href: "/gifting" },
    { name: "Our Story", href: "/about" },
    { name: "Journal", href: "/journal" },
  ];

  const isHome = pathname === "/";
  const navBg = isScrolled || !isHome ? "bg-ivory/90 backdrop-blur-md border-b border-taupe/20" : "bg-transparent";
  const textColor = isScrolled || !isHome ? "text-espresso" : "text-white";

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-espresso text-ivory text-xs font-medium tracking-widest py-2 text-center relative overflow-hidden flex items-center justify-center h-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={announcementIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5 }}
            className="absolute"
          >
            {ANNOUNCEMENTS[announcementIndex]}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Main Navigation */}
      <header
        className={cn(
          "fixed w-full z-40 transition-all duration-300 ease-in-out",
          isScrolled ? "top-0" : "top-8",
          navBg
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Mobile: Hamburger */}
            <div className="flex-1 flex md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className={cn("p-2 -ml-2", textColor)}
                aria-label="Open Menu"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>

            {/* Logo */}
            <div className="flex-1 flex justify-center md:justify-start">
              <Link
                href="/"
                className={cn(
                  "font-serif text-2xl tracking-widest",
                  textColor
                )}
              >
                NOOR&amp;WICK
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex flex-1 justify-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    "text-sm uppercase tracking-wider hover:opacity-70 transition-opacity",
                    textColor
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Icons */}
            <div className="flex-1 flex justify-end items-center space-x-4 md:space-x-6">
              <button className={cn("hover:opacity-70 hidden md:block", textColor)} aria-label="Search">
                <Search className="w-5 h-5 stroke-[1.5]" />
              </button>
              <button className={cn("hover:opacity-70 hidden md:block", textColor)} aria-label="Account">
                <User className="w-5 h-5 stroke-[1.5]" />
              </button>
              <button className={cn("hover:opacity-70 hidden md:block", textColor)} aria-label="Wishlist">
                <Heart className="w-5 h-5 stroke-[1.5]" />
              </button>
              <button
                onClick={() => setIsCartOpen(true)}
                className={cn("hover:opacity-70 relative", textColor)}
                aria-label="Cart"
              >
                <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-2 bg-accent text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-medium">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-espresso/50 z-50 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed inset-y-0 left-0 w-4/5 max-w-sm bg-ivory z-50 flex flex-col shadow-2xl"
            >
              <div className="flex justify-between items-center p-6 border-b border-taupe/20">
                <span className="font-serif text-xl tracking-widest text-espresso">
                  NOOR&amp;WICK
                </span>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 text-espresso hover:opacity-70"
                >
                  <X className="w-5 h-5 stroke-[1.5]" />
                </button>
              </div>
              <nav className="flex flex-col p-6 space-y-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="text-lg uppercase tracking-wider text-espresso font-medium hover:text-accent transition-colors"
                  >
                    {link.name}
                  </Link>
                ))}
              </nav>
              <div className="mt-auto p-6 border-t border-taupe/20 flex gap-6">
                <button className="flex flex-col items-center gap-2 text-espresso hover:text-accent">
                  <User className="w-5 h-5 stroke-[1.5]" />
                  <span className="text-xs uppercase">Account</span>
                </button>
                <button className="flex flex-col items-center gap-2 text-espresso hover:text-accent">
                  <Heart className="w-5 h-5 stroke-[1.5]" />
                  <span className="text-xs uppercase">Wishlist</span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
