import { Hero } from "@/components/home/Hero";
import { TrustStrip } from "@/components/home/TrustStrip";
import { ShopByCollection } from "@/components/home/ShopByCollection";
import { Bestsellers } from "@/components/home/Bestsellers";
import { EditorialStory } from "@/components/home/EditorialStory";
import { ShopByMood } from "@/components/home/ShopByMood";
import { SignatureFeature } from "@/components/home/SignatureFeature";
import { LifestyleGallery } from "@/components/home/LifestyleGallery";
import { WhyUs } from "@/components/home/WhyUs";
import { GiftingFeature } from "@/components/home/GiftingFeature";
import { Reviews } from "@/components/home/Reviews";
import { SocialProof } from "@/components/home/SocialProof";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <ShopByCollection />
      <Bestsellers />
      <EditorialStory />
      <ShopByMood />
      <SignatureFeature />
      <LifestyleGallery />
      <WhyUs />
      <GiftingFeature />
      <Reviews />
      <SocialProof />
    </>
  );
}
