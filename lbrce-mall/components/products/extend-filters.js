"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ExtendFilters() {
  const [filters, setFilters] = useState({
    brand: "",
    minPrice: "",
    maxPrice: "",
    popularity: "",
  });
  const router = useRouter();

  function handleChange(e) {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    // Build query string
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.append(key, value);
    });
    router.push(`/products/results?${params.toString()}`);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap gap-4 mb-6">
      <div>
        <label htmlFor="brand" className="block font-medium">Brand</label>
        <input
          id="brand"
          name="brand"
          type="text"
          value={filters.brand}
          onChange={handleChange}
          className="border rounded p-2"
          placeholder="e.g. Adidas"
        />
      </div>
      <div>
        <label className="block font-medium">Price Range</label>
        <div className="flex gap-2">
          <input
            name="minPrice"
            type="number"
            min="0"
            value={filters.minPrice}
            onChange={handleChange}
            className="border rounded p-2 w-20"
            placeholder="Min"
          />
          <input
            name="maxPrice"
            type="number"
            min="0"
            value={filters.maxPrice}
            onChange={handleChange}
            className="border rounded p-2 w-20"
            placeholder="Max"
          />
        </div>
      </div>
      <div>
        <label htmlFor="popularity" className="block font-medium">Popularity</label>
        <select
          id="popularity"
          name="popularity"
          value={filters.popularity}
          onChange={handleChange}
          className="border rounded p-2"
        >
          <option value="">Any</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>
      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded cursor-pointer"
      >
        Apply Filters
      </button>
    </form>
  );
}