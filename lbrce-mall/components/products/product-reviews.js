"use client";

import { useState } from "react";
import ProductReviews from "@/components/products/product-reviews";

// Example product data (replace with real fetch)
const exampleProduct = {
  id: "p001",
  name: "Adidas Shoes",
  price: 120,
  // ...other fields
};

export default function ProductDetailsPage() {
  const [reviews, setReviews] = useState([]);

  function handleAddReview(newReview) {
    setReviews(prev => [newReview, ...prev]);
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">{exampleProduct.name}</h1>
      <p className="mb-4">Price: ₹{exampleProduct.price}</p>
      {/* ...other product details... */}
      <ProductReviews
        productId={exampleProduct.id}
        reviews={reviews}
        onAddReview={handleAddReview}
      />
    </div>
  );
}

export function ProductReviews({ productId, reviews = [], onAddReview }) {
  const [form, setForm] = useState({ name: "", rating: 5, comment: "" });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (form.name && form.comment) {
      onAddReview({ ...form, rating: Number(form.rating), date: new Date().toISOString() });
      setForm({ name: "", rating: 5, comment: "" });
    }
  }

  return (
    <div className="my-6">
      <h2 className="text-xl font-bold mb-2">Reviews & Ratings</h2>
      {/* Write Your Review Section */}
      <div className="mb-4 p-4 border rounded bg-gray-50">
        <h3 className="font-semibold mb-2">Write Your Review</h3>
        <form onSubmit={handleSubmit} className="flex flex-col gap-2">
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your Name"
            className="border rounded p-2"
            required
          />
          <select
            name="rating"
            value={form.rating}
            onChange={handleChange}
            className="border rounded p-2"
          >
            {[5,4,3,2,1].map(r => (
              <option key={r} value={r}>{r} Star{r > 1 ? "s" : ""}</option>
            ))}
          </select>
          <textarea
            name="comment"
            value={form.comment}
            onChange={handleChange}
            placeholder="Write your review here..."
            className="border rounded p-2"
            required
          />
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded cursor-pointer">
            Submit Review
          </button>
        </form>
      </div>
      {/* Display Reviews */}
      <div>
        {reviews.length === 0 ? (
          <p className="text-gray-500">No reviews yet.</p>
        ) : (
          reviews.map((review, idx) => (
            <div key={idx} className="border-b py-2">
              <div className="font-semibold">{review.name} <span className="text-yellow-500">{"★".repeat(review.rating)}</span></div>
              <div className="text-sm text-gray-600">{new Date(review.date).toLocaleDateString()}</div>
              <div>{review.comment}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}