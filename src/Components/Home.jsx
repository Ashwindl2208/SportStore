import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="bg-gray-100 py-20 text-center">
      <h1 className="text-5xl font-bold">Your Ultimate Sports Store</h1>
      <p className="text-gray-600 mt-4 text-lg">
        Shop premium sports equipment at affordable prices.
      </p>

      <div className="mt-6 flex justify-center gap-6">
        <Link
          to="/products"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          Shop Products
        </Link>

        <Link
          to="/brands"
          className="bg-gray-900 text-white px-6 py-3 rounded-lg hover:bg-gray-800"
        >
          Explore Brands
        </Link>
      </div>
    </section>
  );
}
