import React from "react";

export default function Contact() {
  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold mb-6">Contact Us</h1>

      <form className="max-w-lg bg-white shadow-md p-6 rounded">
        <input className="w-full p-3 border rounded mb-4" placeholder="Your Name" />
        <input className="w-full p-3 border rounded mb-4" placeholder="Email Address" />
        <textarea className="w-full p-3 border rounded mb-4" rows="4" placeholder="Your Message"></textarea>

        <button className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700">
          Send Message
        </button>
      </form>
    </div>
  );
}
