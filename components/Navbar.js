"use client";
import { ShoppingCart, Menu, X, Home, Package, LogOut, LogIn, UserPlus } from "lucide-react";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { isLoggedIn, logout } = useAuth();
  const router = useRouter();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    router.push("/");
    setIsMenuOpen(false);
  };

  const navItems = isLoggedIn ? [
    { href: "/", label: "Home", icon: Home },
    { href: "/products", label: "Products", icon: Package },
  ] : [
    { href: "/login", label: "Login", icon: LogIn },
  ];

  return (
    <nav className={`
      fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out
      ${isScrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200/20' 
        : 'bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-700'
      }
    `}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 lg:h-20">
          
          {/* Logo */}
          <Link 
            href="/" 
            className={`
              text-xl md:text-2xl lg:text-3xl font-bold transition-all duration-300 ease-in-out
              hover:scale-105 active:scale-95
              ${isScrolled ? 'text-purple-700' : 'text-white'}
            `}
          >
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Apna
            </span>
            <span className={isScrolled ? 'text-gray-700' : 'text-white'}>
              Store
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`
                  group relative flex items-center gap-2 px-4 py-2 rounded-xl font-medium
                  transition-all duration-300 ease-in-out transform hover:scale-105
                  ${isScrolled 
                    ? 'text-gray-700 hover:text-purple-600 hover:bg-purple-50' 
                    : 'text-white/90 hover:text-white hover:bg-white/10'
                  }
                `}
              >
                <item.icon size={18} />
                <span>{item.label}</span>
                <div className="absolute inset-x-0 -bottom-1 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out rounded-full" />
              </Link>
            ))}

            {isLoggedIn && (
              <Link
                href="/cart"
                className={`
                  group relative flex items-center gap-2 px-4 py-2 mx-2 rounded-xl font-semibold
                  transition-all duration-300 ease-in-out transform hover:scale-105 hover:shadow-lg
                  ${isScrolled 
                    ? 'bg-purple-600 text-white hover:bg-purple-700 shadow-purple-200' 
                    : 'bg-white text-purple-700 hover:bg-purple-50 shadow-white/20'
                  }
                `}
              >
                <ShoppingCart size={20} className="transition-transform group-hover:scale-110" />
                <span>Cart</span>
              </Link>
            )}

            {isLoggedIn ? (
              <button
                onClick={handleLogout}
                className={`
                  flex items-center gap-2 px-4 py-2 rounded-xl font-medium
                  transition-all duration-300 ease-in-out transform hover:scale-105
                  ${isScrolled 
                    ? 'bg-gray-100 text-gray-700 hover:bg-red-50 hover:text-red-600' 
                    : 'bg-white/10 text-white hover:bg-red-500 hover:text-white'
                  }
                `}
              >
                <LogOut size={18} />
                <span>Logout</span>
              </button>
            ) : (
              <Link
                href="/signup"
                className={`
                  flex items-center gap-2 px-6 py-2 rounded-xl font-semibold
                  transition-all duration-300 ease-in-out transform hover:scale-105 hover:shadow-lg
                  ${isScrolled 
                    ? 'bg-purple-600 text-white hover:bg-purple-700' 
                    : 'bg-white text-purple-700 hover:bg-purple-50'
                  }
                `}
              >
                <UserPlus size={18} />
                <span>Sign Up</span>
              </Link>
            )}
          </div>

          {/* Mobile/Tablet Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`
              lg:hidden p-2 rounded-lg transition-all duration-300 ease-in-out
              ${isScrolled 
                ? 'text-gray-700 hover:bg-gray-100' 
                : 'text-white hover:bg-white/10'
              }
            `}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile/Tablet Menu */}
        <div className={`
          lg:hidden overflow-hidden transition-all duration-300 ease-in-out
          ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}
        `}>
          <div className="py-4 space-y-2">
            {navItems.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className={`
                  flex items-center gap-3 px-4 py-3 rounded-lg font-medium
                  transition-all duration-300 ease-in-out transform hover:scale-[1.02]
                  ${isScrolled 
                    ? 'text-gray-700 hover:bg-purple-50 hover:text-purple-600' 
                    : 'text-white/90 hover:bg-white/10 hover:text-white'
                  }
                `}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <item.icon size={20} />
                <span>{item.label}</span>
              </Link>
            ))}

            {isLoggedIn && (
              <Link
                href="/cart"
                onClick={() => setIsMenuOpen(false)}
                className={`
                  flex items-center gap-3 px-4 py-3 rounded-lg font-medium
                  transition-all duration-300 ease-in-out transform hover:scale-[1.02]
                  ${isScrolled 
                    ? 'text-gray-700 hover:bg-purple-50 hover:text-purple-600' 
                    : 'text-white/90 hover:bg-white/10 hover:text-white'
                  }
                `}
              >
                <ShoppingCart size={20} />
                <span>Cart</span>
              </Link>
            )}

            <div className="border-t border-gray-200/20 my-2"></div>

            {isLoggedIn ? (
              <button
                onClick={handleLogout}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium text-left
                  transition-all duration-300 ease-in-out transform hover:scale-[1.02]
                  ${isScrolled 
                    ? 'text-red-600 hover:bg-red-50' 
                    : 'text-red-300 hover:bg-red-500/10 hover:text-red-200'
                  }
                `}
              >
                <LogOut size={20} />
                <span>Logout</span>
              </button>
            ) : (
              <Link
                href="/signup"
                onClick={() => setIsMenuOpen(false)}
                className={`
                  flex items-center gap-3 px-4 py-3 rounded-lg font-semibold
                  transition-all duration-300 ease-in-out transform hover:scale-[1.02]
                  ${isScrolled 
                    ? 'bg-purple-600 text-white hover:bg-purple-700' 
                    : 'bg-white text-purple-700 hover:bg-purple-50'
                  }
                `}
              >
                <UserPlus size={20} />
                <span>Sign Up</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}