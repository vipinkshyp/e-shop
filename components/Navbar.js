"use client";
import { ShoppingCart } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isLoggedIn, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <nav className=" text-white bg-gradient-to-r from-purple-500 via-purple-600 to-purple-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-purple-300 dark:focus:ring-purple-800 shadow-lg shadow-purple-500/50 dark:shadow-lg dark:shadow-purple-800/80 font-medium rounded-lg text-sm px-5  text-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-xl md:text-2xl font-bold">
            Apna Store
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            {isLoggedIn ? (
              <>
                <Link
                  href="/"
                  className="hover:text-gray-300 transition-colors"
                >
                  Home
                </Link>
                <Link
                  href="/products"
                  className="hover:text-gray-300 transition-colors"
                >
                  Products
                </Link>
                <Link
                  href="/cart"
                  className="hover:text-gray-300 transition-colors"
                >
                  <button className="flex items-center gap-2 bg-white text-purple-700 px-4 py-2 rounded-xl font-semibold hover:bg-purple-100 transition">
                    <ShoppingCart size={20} /> Cart
                  </button>
                </Link>
                <button
                  onClick={handleLogout}
                  className="bg-white text-black px-4 py-2 rounded hover:bg-gray-200 transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="hover:text-gray-300 transition-colors"
                >
                  Login
                </Link>
                <Link
                  href="/signup"
                  className="bg-white text-black px-4 py-2 rounded hover:bg-gray-200 transition-colors"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4">
            {isLoggedIn ? (
              <div className="flex flex-col space-y-2">
                <Link
                  href="/products"
                  className="block py-2 hover:text-gray-300"
                >
                  Products
                </Link>
                <Link href="/cart" className="block py-2 hover:text-gray-300">
                  Cart
                </Link>
                <button
                  onClick={handleLogout}
                  className="bg-white text-black px-4 py-2 rounded hover:bg-gray-200 text-left"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex flex-col space-y-2">
                <Link href="/login" className="block py-2 hover:text-gray-300">
                  Login
                </Link>
                <Link
                  href="/signup"
                  className="bg-white text-black px-4 py-2 rounded hover:bg-gray-200 text-center"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
