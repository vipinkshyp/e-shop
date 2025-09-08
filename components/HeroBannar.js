"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/button";
import { Macondo } from "next/font/google";

const macondo = Macondo({ weight: "400", subsets: ["latin"] });

const slides = [
  {
    id: 1,
    image: "/img2.webp",
    img: "/pizza7.png",
    title: "Spicy Italian Pizza",
    subtitle:
      "Black olives, golden corn, jalapeños & extra cheese loaded with spice",
  },
  {
    id: 2,
    image: "/img1.webp",
    img: "/pix.png",
    title: "Italy Treat Pizza",
    subtitle:
      "A cheesy delight with capsicum, mushrooms, baby corn & red paprika",
  },
  {
    id: 3,
    image: "/img3.webp",
    img: "/piz.png",
    title: "Makhni Pizza",
    subtitle: "Rich makhni sauce topped with onion, paneer & capsicum",
  }
];

export default function HeroBanner() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000); // ⏳ थोड़ा slow change (4s) for better look
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-80 overflow-hidden">
      {/* Background image with smooth fade */}
      <div className="absolute inset-0">
        {slides.map((slide, idx) => (
          <Image
            key={slide.id}
            src={slide.image}
            alt={slide.title}
            fill
            priority={idx === current}
            sizes="(max-width: 768px) 100vw, 100vw"
            className={`object-cover absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === current ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
      </div>

      {/* Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2 z-20">
        {slides.map((_, idx) => (
          <div
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`w-2 h-2 rounded-full transition transform ${
              current === idx
                ? "bg-red-600 scale-125"
                : "bg-white/80 hover:bg-white"
            }`}
          ></div>
        ))}
      </div>
    </div>
  );
}
