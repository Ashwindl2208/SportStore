import React from "react";

const brands = [
  { name: "Nike", img: "/images/nike.png" },
  { name: "Adidas", img: "/images/adidas.png" },
  { name: "Puma", img: "/images/puma.png" },
  { name: "SG", img: "/images/sg.png" }
];

export default function Brands() {
  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold mb-6">Top Sports Brands</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {brands.map((brand) => (
          <div key={brand.name} className="bg-white p-6 shadow text-center rounded">
            <img src={brand.img} alt={brand.name} className="h-20 mx-auto" />
            <h2 className="mt-4 text-xl font-semibold">{brand.name}</h2>
          </div>
        ))}
      </div>
    </div>
  );
}
