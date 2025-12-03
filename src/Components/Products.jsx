import React from "react";
import { Link } from "react-router-dom";

const productList = [
  { id: 1, name: "Football", price: "₹999", img: "https://m.media-amazon.com/images/I/71JQBxkqKeL.jpg" },
  { id: 2, name: "Cricket Bat", price: "₹2499", img: "https://m.media-amazon.com/images/I/71asWcShjQL.jpg" },
  { id: 3, name: "Badminton Racket", price: "₹799", img: "https://m.media-amazon.com/images/I/71ClXcJtS1L.jpg" },
  { id: 4, name: "Basketball", price: "₹1299", img: "https://m.media-amazon.com/images/I/81DmB7CqXNL.jpg" },
  { id: 5, name: "Tennis Racket", price: "₹1999", img: "https://m.media-amazon.com/images/I/71N0UF+jOAL.jpg" },
  { id: 6, name: "Cricket Helmet", price: "₹1599", img: "https://m.media-amazon.com/images/I/81rQ2wwLqVL.jpg" },
  { id: 7, name: "Goalkeeper Gloves", price: "₹899", img: "https://m.media-amazon.com/images/I/81VudIENy7L.jpg" },
  { id: 8, name: "Running Shoes", price: "₹2999", img: "https://m.media-amazon.com/images/I/71WY4gbHZNL.jpg" },
  { id: 9, name: "Skateboard", price: "₹1899", img: "https://m.media-amazon.com/images/I/81wM+9KuXCL.jpg" },
  { id: 10, name: "Hockey Stick", price: "₹1499", img: "https://m.media-amazon.com/images/I/71yhrUytTBL.jpg" },
  { id: 11, name: "Yoga Mat", price: "₹699", img: "https://m.media-amazon.com/images/I/61-9P3RIFWL.jpg" },
  { id: 12, name: "Cricket Ball", price: "₹399", img: "https://m.media-amazon.com/images/I/51VBOALGVjL.jpg" },
];

export default function Products() {
  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold mb-6">Sports Products</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {productList.map((product) => (
          <div key={product.id} className="bg-white p-4 shadow-md rounded-lg">
            <img
              src={product.img}
              alt={product.name}
              className="h-40 w-full object-cover rounded"
            />
            <h2 className="mt-3 text-xl font-semibold">{product.name}</h2>
            <p className="text-gray-700">{product.price}</p>

            <Link
              to={`/product/${product.id}`}
              className="block mt-3 bg-blue-600 text-white text-center py-2 rounded hover:bg-blue-700"
            >
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
