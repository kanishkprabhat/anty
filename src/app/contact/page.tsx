import React from "react";

export default function ContactPage() {
  return (
    <div className="pt-28 pb-20 bg-ivory text-espresso min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="font-serif text-4xl md:text-5xl mb-4">CONTACT US</h1>
          <p className="text-espresso/70">We're here to help.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div>
            <h3 className="font-serif text-2xl mb-4">Customer Care</h3>
            <p className="text-espresso/70 mb-2">care@lumierecandles.com</p>
            <p className="text-espresso/70 mb-6">+91 98765 43210</p>
            
            <h3 className="font-serif text-2xl mb-4">Press & Wholesale</h3>
            <p className="text-espresso/70">partnerships@lumierecandles.com</p>
          </div>
          
          <div>
            <form className="space-y-6">
              <div>
                <label className="block text-xs tracking-widest uppercase mb-2">Name</label>
                <input type="text" className="w-full border-b border-espresso/30 bg-transparent py-2 focus:outline-none focus:border-espresso transition-colors" />
              </div>
              <div>
                <label className="block text-xs tracking-widest uppercase mb-2">Email</label>
                <input type="email" className="w-full border-b border-espresso/30 bg-transparent py-2 focus:outline-none focus:border-espresso transition-colors" />
              </div>
              <div>
                <label className="block text-xs tracking-widest uppercase mb-2">Message</label>
                <textarea rows={4} className="w-full border-b border-espresso/30 bg-transparent py-2 focus:outline-none focus:border-espresso transition-colors resize-none"></textarea>
              </div>
              <button className="bg-espresso text-ivory px-8 py-4 text-sm tracking-widest uppercase font-medium hover:bg-espresso/90 transition-colors">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
