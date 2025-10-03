"use client";

import { useState } from "react";
import ProductReviews from "@/components/products/product-reviews";

const exampleProduct = {
  id: "p001",
  name: "Adidas Shoes",
  price: 120,
  description: "Comfortable running shoes.",
};

export default function ProductDetailsPage() {
  const [reviews, setReviews] = useState([]);

  function handleAddReview(newReview) {
    setReviews(prev => [newReview, ...prev]);
  }

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-2">{exampleProduct.name}</h1>
      <p className="mb-2">Price: ₹{exampleProduct.price}</p>
      <p className="mb-4">{exampleProduct.description}</p>
      {/* Review Section */}
      <ProductReviews
        productId={exampleProduct.id}
        reviews={reviews}
        onAddReview={handleAddReview}
      />
    </div>
  );
}