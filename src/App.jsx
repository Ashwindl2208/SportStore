import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./Components/Header";
import Footer from "./Components/Footer";

import Home from "./Components/Home";
import ProductDetails from "./Components/ProductDetails";
import Products from "./Components/Products";
import Brands from "./Components/Brands";
import Contact from "./Components/Contact";

import Login from "./Components/Login";
import Register from "./Components/Register";

export default function App() {
  return (
    <Router>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/brands" element={<Brands />} />
        <Route path="/contact" element={<Contact />} />

        {/* 👉 New Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>

      <Footer />
    </Router>
  );
}
