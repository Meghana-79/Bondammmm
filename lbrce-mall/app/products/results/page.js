"use client";

import { useSearchParams } from "next/navigation";
import { useMemo } from "react";

// Sample products data
const allProducts = [
  { id: 1, name: "Adidas Shoes", brand: "Adidas", price: 120, popularity: "high" },
  { id: 1.1, name: "Adidas Shoes", brand: "Adidas", price: 30, popularity: "high" },
  { id: 1.2, name: "Adidas Shoes", brand: "Adidas", price: 40, popularity: "high" },
  { id: 2, name: "Nike Bag", brand: "Nike", price: 80, popularity: "medium" },
  { id: 3, name: "Puma Cap", brand: "Puma", price: 30, popularity: "low" },
  { id: 4, name: "Campus Backpack", brand: "Campus", price: 60, popularity: "medium" },
  { id: 5, name: "Reebok Socks", brand: "Reebok", price: 20, popularity: "low" },
];

export default function ResultsPage() {
  const params = useSearchParams();

  const filteredProducts = useMemo(() => {
    let result = allProducts;
    const brand = params.get("brand");
    const minPrice = params.get("minPrice");
    const maxPrice = params.get("maxPrice");
    const popularity = params.get("popularity");

    if (brand) {
      result = result.filter(product =>
        product.brand.toLowerCase().includes(brand.toLowerCase())
      );
    }
    if (minPrice) {
      result = result.filter(product => product.price >= Number(minPrice));
    }
    if (maxPrice) {
      result = result.filter(product => product.price <= Number(maxPrice));
    }
    if (popularity) {
      result = result.filter(product => product.popularity === popularity);
    }
    return result;
  }, [params]);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Filtered Products</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {filteredProducts.length === 0 ? (
          <div className="col-span-3 text-center text-gray-500">No products found.</div>
        ) : (
          filteredProducts.map(product => (
            <div key={product.id} className="border p-4 rounded shadow">
              <h2 className="font-semibold">{product.name}</h2>
              <p>Brand: {product.brand}</p>
              <p>Price: ₹{product.price}</p>
              <p>Popularity: {product.popularity}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}