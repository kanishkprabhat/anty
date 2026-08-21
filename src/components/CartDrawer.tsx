"use client";

import React from "react";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "./CartProvider";
import Image from "next/image";
import Link from "next/link";

export function CartDrawer() {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, cartTotal } = useCart();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-espresso/50 z-50 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-y-0 right-0 w-full max-w-md bg-ivory z-50 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex justify-between items-center p-6 border-b border-taupe/20">
              <h2 className="font-serif text-xl text-espresso tracking-wide flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
                YOUR BAG
              </h2>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 text-espresso hover:opacity-70 transition-opacity"
                aria-label="Close cart"
              >
                <X className="w-6 h-6 stroke-[1.5]" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 hide-scrollbar">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 text-espresso/70">
                  <ShoppingBag className="w-12 h-12 stroke-[1]" />
                  <p className="text-lg">Your bag is empty.</p>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="mt-4 px-8 py-3 border border-espresso text-sm tracking-widest uppercase hover:bg-espresso hover:text-ivory transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex gap-4 border-b border-taupe/20 pb-6 last:border-0">
                    <div className="relative w-24 h-32 bg-beige overflow-hidden">
                      {/* Placeholder for actual image */}
                      <div className="absolute inset-0 bg-taupe/30" />
                      {item.image && (
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      )}
                    </div>
                    <div className="flex-1 flex flex-col">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-espresso font-medium">{item.name}</h3>
                          <p className="text-espresso/60 text-sm mt-1">{item.scent}</p>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-espresso/40 hover:text-espresso"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="mt-auto flex justify-between items-center">
                        <div className="flex items-center border border-taupe/50">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-2 text-espresso hover:bg-beige transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-8 text-center text-sm">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-2 text-espresso hover:bg-beige transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="text-espresso font-medium">₹{item.price.toLocaleString("en-IN")}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-taupe/20 bg-ivory">
                <div className="flex justify-between text-lg font-medium text-espresso mb-4">
                  <span>Subtotal</span>
                  <span>₹{cartTotal.toLocaleString("en-IN")}</span>
                </div>
                <p className="text-sm text-espresso/60 mb-6 text-center">
                  Shipping and taxes calculated at checkout.
                </p>
                <Link
                  href="/cart"
                  onClick={() => setIsCartOpen(false)}
                  className="w-full block text-center bg-espresso text-ivory py-4 text-sm tracking-widest uppercase hover:bg-espresso/90 transition-colors"
                >
                  Checkout
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
