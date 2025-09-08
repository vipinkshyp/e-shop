"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/button";
import { Macondo } from "next/font/google";
import { ChevronLeft, ChevronRight, Sparkles, Star, ShoppingCart } from "lucide-react";

const macondo = Macondo({ weight: "400", subsets: ["latin"] });

const slides = [
  {
    id: 1,
    image: "/img2.webp",
    img: "/pizza7.png",
    title: "Spicy Italian Pizza",
    subtitle: "Black olives, golden corn, jalapeños & extra cheese loaded with spice",
    color: "from-red-500 to-orange-500",
    accent: "text-red-400",
    bgColor: "bg-red-500/20"
  },
  {
    id: 2,
    image: "/img1.webp", 
    img: "/pix.png",
    title: "Italy Treat Pizza",
    subtitle: "A cheesy delight with capsicum, mushrooms, baby corn & red paprika",
    color: "from-green-500 to-emerald-500",
    accent: "text-green-400",
    bgColor: "bg-green-500/20"
  },
  {
    id: 3,
    image: "/img3.webp",
    img: "/piz.png", 
    title: "Makhni Pizza",
    subtitle: "Rich makhni sauce topped with onion, paneer & capsicum",
    color: "from-purple-500 to-pink-500",
    accent: "text-purple-400",
    bgColor: "bg-purple-500/20"
  }
];

export default function HeroBanner() {
  const [current, setCurrent] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => {
        setDirection(1);
        return (prev + 1) % slides.length;
      });
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const goToSlide = (index) => {
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
  };

  const nextSlide = () => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="relative top-20 w-full h-[40vh] sm:h-[60vh] lg:h-[70vh] overflow-hidden rounded-b-3xl">
      
      {/* Animated Background with Lighting Effects */}
      <div className="absolute inset-0">
        {slides.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
              idx === current ? "opacity-100 scale-100" : "opacity-0 scale-105"
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              priority={idx === current}
              sizes="(max-width: 768px) 100vw, 100vw"
              className="object-cover"
            />
            
            {/* Dynamic Gradient Overlay */}
            <div className={`absolute inset-0 bg-gradient-to-br ${slide.color} opacity-30 mix-blend-multiply`} />
            
            {/* Animated Light Rays */}
            <div className="absolute inset-0 overflow-hidden">
              <div className={`absolute -top-20 -left-20 w-96 h-96 bg-gradient-radial ${slide.bgColor} rounded-full blur-3xl animate-pulse`} />
              <div className={`absolute -bottom-20 -right-20 w-80 h-80 bg-gradient-radial ${slide.bgColor} rounded-full blur-3xl animate-pulse`} style={{animationDelay: '1s'}} />
            </div>
          </div>
        ))}
        
        {/* Main Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40" />
      </div>

      {/* Floating Elements */}
      <div className="absolute top-10 right-10 animate-bounce">
        <Sparkles className="text-yellow-400 w-6 h-6 sm:w-8 sm:h-8" />
      </div>
      <div className="absolute bottom-20 left-10 animate-bounce" style={{animationDelay: '0.5s'}}>
        <Star className="text-yellow-300 w-4 h-4 sm:w-6 sm:h-6" />
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 hover:scale-110 transform transition-all duration-300 z-20"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 hover:scale-110 transform transition-all duration-300 z-20"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Enhanced Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-3 z-20">
        {slides.map((slide, idx) => (
          <button
            key={idx}
            onClick={() => goToSlide(idx)}
            className={`relative transition-all duration-300 ${
              current === idx
                ? "w-8 h-3 bg-gradient-to-r " + slide.color + " rounded-full shadow-lg"
                : "w-3 h-3 bg-white/60 hover:bg-white/80 rounded-full"
            }`}
          >
            {current === idx && (
              <div className={`absolute inset-0 bg-gradient-to-r ${slide.color} rounded-full blur-sm opacity-60`} />
            )}
          </button>
        ))}
      </div>

      {/* Custom Styles */}
      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        .bg-gradient-radial {
          background: radial-gradient(circle, currentColor 0%, transparent 70%);
        }
      `}</style>
    </div>
  );
}