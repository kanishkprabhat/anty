"use client";

import React from "react";
import { useParams } from "next/navigation";
import ShopPage from "@/app/shop/page"; // Reusing shop page for demo

export default function CollectionPage() {
  const params = useParams();
  
  return (
    <div>
      {/* In a real app, this would filter by collection based on params.collection */}
      <ShopPage />
    </div>
  );
}
