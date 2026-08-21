import { ShopByCollection } from "@/components/home/ShopByCollection";

export default function CollectionsPage() {
  return (
    <div className="pt-20 bg-ivory text-espresso min-h-screen">
      <div className="text-center py-16 bg-beige">
        <h1 className="font-serif text-4xl md:text-6xl mb-4">OUR COLLECTIONS</h1>
        <p className="text-espresso/70 max-w-xl mx-auto px-4 text-sm md:text-base">
          Explore our thoughtfully curated collections of premium candles, each designed to evoke a unique sensory experience.
        </p>
      </div>
      <ShopByCollection />
    </div>
  );
}
