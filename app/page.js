"use client";
import HeroBanner from "@/components/HeroBannar";
import Image from "next/image";
import Link from "next/link";
export default function Home() {
  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: "$99",
      image: "/headphone.webp",
    },
    {
      id: 2,
      name: "Smart Watch",
      price: "$149",
      image:
        "/R.jpg",
    },
    { id: 3, name: "Gaming Mouse", price: "$59", image: "/mouse.avif" },
    {
      id: 4,
      name: "Mechanical Keyboard",
      price: "$129",
      image: "/keyboard.webp",
    },
    {
      id: 5,
      name: "IPhome",
      price: "$799",
      image: "/iphone.webp",
    },
    {
      id: 6,
      name: "Smart Phone",
      price: "$149",
      image:
        "/R.jpg",
    },
    { id: 7, name: "Gaming Mouse", price: "$59", image: "/mouse.avif" },
    {
      id: 8,
      name: "Leptop ",
      price: "$129",
      image: "/keyboard.webp",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900">
      <div>
        <HeroBanner />
      </div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-700 to-purple-500 text-white py-20 text-center">
        <h2 className="text-4xl md:text-6xl font-bold mb-4">
          Shop the Best Deals
        </h2>
        <p className="text-lg md:text-xl mb-6">
          Discover trendy and modern products at unbeatable prices
        </p>
        <button className="bg-white text-purple-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-200 transition">
          Shop Now
        </button>
      </section>

      {/* Products Section */}
      <section className="py-16 px-6 md:px-12 container m-auto">
        <h3 className="text-3xl font-bold text-center text-purple-700 mb-10">
          Featured Products
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white border rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition"
            >
              <Link href="/signup">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={400}
                  height={300}
                  className="w-60 h-60 object-cover"
                />
                <div className="p-4">
                  <h4 className="text-lg font-semibold">{product.name}</h4>
                  <p className="text-purple-700 font-bold mt-2">
                    {product.price}
                  </p>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
