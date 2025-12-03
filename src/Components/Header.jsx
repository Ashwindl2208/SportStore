import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-gray-900 text-white p-4">
      <nav className="container mx-auto flex justify-between items-center">
        
        {/* Logo */}
        <h1 className="text-2xl font-bold">SportsZone</h1>

        {/* Navigation Menu */}
        <ul className="flex gap-6 text-lg">
          <li><Link to="/" className="hover:text-yellow-400">Home</Link></li>
          <li><Link to="/products" className="hover:text-yellow-400">Products</Link></li>
          <li><Link to="/brands" className="hover:text-yellow-400">Brands</Link></li>
          <li><Link to="/contact" className="hover:text-yellow-400">Contact</Link></li>
        </ul>

        {/* Login & Register Buttons */}
        <div className="flex gap-4">
          <Link
            to="/login"
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg"
          >
            Register
          </Link>
        </div>

      </nav>
    </header>
  );
}
