"use client";

import HeroBanner from "@/components/HeroBannar";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const products = [
    { id: 1, name: "Wireless Headphones", price: "$99", image: "/headphone.webp" },
    { id: 2, name: "Smart Watch", price: "$149", image: "/R.jpg" },
    { id: 3, name: "Gaming Mouse", price: "$59", image: "/mouse.avif" },
    { id: 4, name: "Mechanical Keyboard", price: "$129", image: "/keyboard.webp" },
    { id: 5, name: "iPhone", price: "$799", image: "/iphone.webp" },
    { id: 6, name: "T-Shirt", price: "$29", image: "/tisart2.webp" },
    { id: 7, name: "Smartphone", price: "$699", image: "/vivo.webp" },
    { id: 8, name: "Running Shoes", price: "$79", image: "/shoes1.webp" },
  ];

  return (
    <div className="min-h-screen relative space-y-16 flex flex-col bg-gray-50 text-gray-900">
      {/* Hero Banner */}
      <HeroBanner />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-700 to-purple-500 rounded-2xl text-white py-20 text-center">
        <h2 className="text-4xl md:text-6xl font-extrabold mb-4">
          Shop the Best Deals
        </h2>
        <p className="text-lg md:text-xl mb-6 opacity-90">
          Discover trendy and modern products at unbeatable prices
        </p>
        <Link
          href="/signup"
          className="bg-white text-purple-700 px-8 py-3 rounded-full font-semibold shadow-md hover:bg-gray-200 hover:scale-105 transition-transform"
        >
          Shop Now
        </Link>
      </section>

      {/* Products Section */}
      <section className="py-16 px-4 md:px-12 container mx-auto">
        <h3 className="text-3xl font-bold text-center text-purple-700 mb-12">
          Featured Products
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-10">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl shadow-md overflow-hidden 
              border hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer"
            >
              <Link href="/signup">
                <div className="relative w-full h-56">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-4 text-center">
                  <h4 className="text-lg font-semibold truncate">
                    {product.name}
                  </h4>
                  <p className="text-purple-700 font-bold mt-2">
                    {product.price}
                  </p>
                  <button className="mt-4 w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition">
                    Add to Cart
                  </button>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
