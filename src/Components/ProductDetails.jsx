import React from "react";
import { useParams } from "react-router-dom";

const productData = {
  1: {
    name: "Football",
    price: "₹999",
    desc: "Premium synthetic leather football ideal for training and matches.",
    img: "https://m.media-amazon.com/images/I/71JQBxkqKeL.jpg",
  },

  2: {
    name: "Cricket Bat",
    price: "₹2499",
    desc: "Grade A Kashmir Willow cricket bat for powerful shots.",
    img: "https://m.media-amazon.com/images/I/71asWcShjQL.jpg",
  },

  3: {
    name: "Badminton Racket",
    price: "₹799",
    desc: "Lightweight carbon-fiber racket for smooth play.",
    img: "https://m.media-amazon.com/images/I/71ClXcJtS1L.jpg",
  },

  4: {
    name: "Basketball",
    price: "₹1299",
    desc: "Durable rubber basketball suitable for indoor/outdoor use.",
    img: "https://m.media-amazon.com/images/I/81DmB7CqXNL.jpg",
  },

  5: {
    name: "Tennis Racket",
    price: "₹1999",
    desc: "High-tension tennis racket for advanced players.",
    img: "https://m.media-amazon.com/images/I/71N0UF+jOAL.jpg",
  },

  6: {
    name: "Cricket Helmet",
    price: "₹1599",
    desc: "Shock-resistant cricket helmet with steel grill.",
    img: "https://m.media-amazon.com/images/I/81rQ2wwLqVL.jpg",
  },

  7: {
    name: "Goalkeeper Gloves",
    price: "₹899",
    desc: "Anti-slip latex gloves for football goalkeepers.",
    img: "https://m.media-amazon.com/images/I/81VudIENy7L.jpg",
  },

  8: {
    name: "Running Shoes",
    price: "₹2999",
    desc: "Lightweight cushioned running shoes for long-distance runners.",
    img: "https://m.media-amazon.com/images/I/71WY4gbHZNL.jpg",
  },

  9: {
    name: "Skateboard",
    price: "₹1899",
    desc: "Durable wooden skateboard with premium wheels.",
    img: "https://m.media-amazon.com/images/I/81wM+9KuXCL.jpg",
  },

  10: {
    name: "Hockey Stick",
    price: "₹1499",
    desc: "Strong fiberglass hockey stick for intermediate players.",
    img: "https://m.media-amazon.com/images/I/71yhrUytTBL.jpg",
  },

  11: {
    name: "Yoga Mat",
    price: "₹699",
    desc: "Non-slip yoga mat ideal for daily workout and meditation.",
    img: "https://m.media-amazon.com/images/I/61-9P3RIFWL.jpg",
  },

  12: {
    name: "Cricket Ball",
    price: "₹399",
    desc: "Leather cricket ball suitable for all-level matches.",
    img: "https://m.media-amazon.com/images/I/51VBOALGVjL.jpg",
  },
};

export default function ProductDetails() {
  const { id } = useParams();
  const product = productData[id];

  return (
    <div className="p-10 flex flex-col md:flex-row gap-10">
      <img
        src={product.img}
        alt={product.name}
        className="w-80 rounded shadow-lg"
      />

      <div>
        <h1 className="text-4xl font-bold">{product.name}</h1>
        <p className="text-gray-700 mt-4">{product.desc}</p>
        <p className="text-2xl font-semibold mt-4">{product.price}</p>

        <button className="mt-6 bg-green-600 text-white px-6 py-3 rounded hover:bg-green-700">
          Add to Cart
        </button>
      </div>
    </div>
  );
}
