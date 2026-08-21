"use client";

import React from "react";
import { useCart } from "@/components/CartProvider";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, X } from "lucide-react";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();

  return (
    <div className="pt-28 pb-20 bg-ivory text-espresso min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-4xl mb-12">YOUR BAG</h1>

        {cart.length === 0 ? (
          <div className="text-center py-20 bg-beige">
            <h2 className="font-serif text-2xl mb-4">Your bag is empty</h2>
            <Link 
              href="/shop" 
              className="inline-block px-8 py-4 bg-espresso text-ivory text-sm tracking-widest uppercase font-medium hover:bg-espresso/90 transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-24">
            
            {/* Cart Items */}
            <div className="lg:w-2/3">
              <div className="hidden md:grid grid-cols-6 gap-4 border-b border-taupe/20 pb-4 mb-6 text-xs tracking-widest uppercase font-medium text-espresso/60">
                <div className="col-span-3">Product</div>
                <div className="col-span-1 text-center">Price</div>
                <div className="col-span-1 text-center">Quantity</div>
                <div className="col-span-1 text-right">Total</div>
              </div>
              
              <div className="space-y-8">
                {cart.map((item) => (
                  <div key={item.id} className="grid grid-cols-1 md:grid-cols-6 gap-4 md:items-center pb-8 border-b border-taupe/20">
                    <div className="col-span-1 md:col-span-3 flex gap-6">
                      <div className="relative w-24 md:w-32 aspect-[3/4] bg-beige flex-shrink-0">
                        <Image src={item.image} alt={item.name} fill className="object-cover" />
                      </div>
                      <div className="flex flex-col justify-center">
                        <Link href={`/product/${item.id}`} className="font-serif text-lg md:text-xl hover:text-accent transition-colors">
                          {item.name}
                        </Link>
                        <p className="text-sm text-espresso/60 mt-1 mb-4">{item.scent}</p>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-xs tracking-widest uppercase font-medium text-espresso/60 hover:text-espresso text-left flex items-center gap-1"
                        >
                          <X className="w-3 h-3" /> Remove
                        </button>
                      </div>
                    </div>
                    
                    <div className="col-span-1 md:text-center text-sm font-medium mt-4 md:mt-0">
                      <span className="md:hidden text-espresso/60 mr-2">Price:</span>
                      ₹{item.price.toLocaleString("en-IN")}
                    </div>
                    
                    <div className="col-span-1 flex justify-start md:justify-center mt-4 md:mt-0">
                      <div className="flex items-center border border-espresso/20 w-24 h-10">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="flex-1 h-full flex items-center justify-center hover:bg-beige transition-colors text-espresso/70"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="flex-1 text-center font-medium text-sm">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="flex-1 h-full flex items-center justify-center hover:bg-beige transition-colors text-espresso/70"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                    
                    <div className="col-span-1 md:text-right text-sm font-medium mt-4 md:mt-0">
                      <span className="md:hidden text-espresso/60 mr-2">Total:</span>
                      ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:w-1/3">
              <div className="bg-beige p-8 sticky top-32">
                <h3 className="font-serif text-2xl mb-6">Order Summary</h3>
                
                <div className="space-y-4 text-sm mb-6 border-b border-taupe/20 pb-6">
                  <div className="flex justify-between">
                    <span className="text-espresso/70">Subtotal</span>
                    <span className="font-medium">₹{cartTotal.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-espresso/70">Shipping</span>
                    <span className="font-medium">{cartTotal > 999 ? "Free" : "₹150"}</span>
                  </div>
                </div>
                
                <div className="flex justify-between items-center mb-8">
                  <span className="font-serif text-xl">Total</span>
                  <span className="font-serif text-xl">
                    ₹{(cartTotal + (cartTotal > 999 || cartTotal === 0 ? 0 : 150)).toLocaleString("en-IN")}
                  </span>
                </div>
                
                <button className="w-full bg-espresso text-ivory py-4 text-sm tracking-widest uppercase font-medium hover:bg-espresso/90 transition-colors">
                  Proceed to Checkout
                </button>
                
                <p className="text-xs text-center text-espresso/60 mt-4">
                  Secure checkout. Taxes calculated at next step.
                </p>
              </div>
            </div>
            
          </div>
        )}
      </div>
    </div>
  );
}
