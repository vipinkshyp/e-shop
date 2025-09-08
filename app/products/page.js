'use client';
import toast from 'react-hot-toast';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [category, setCategory] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const token = Cookies.get('token');
    if (!token) {
      router.push('/login');
      return;
    }
    fetchProducts();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [products, category, minPrice, maxPrice]);

  const fetchProducts = async () => {
    try {
      const response = await fetch('/api/products');
      const data = await response.json();
      setProducts(data);
      setFilteredProducts(data);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = products;

    if (category) {
      filtered = filtered.filter(p => p.category === category);
    }

    if (minPrice) {
      filtered = filtered.filter(p => p.price >= parseInt(minPrice));
    }

    if (maxPrice) {
      filtered = filtered.filter(p => p.price <= parseInt(maxPrice));
    }

    setFilteredProducts(filtered);
  };

  const addToCart = async (productId) => {
    const token = Cookies.get('token');
    try {
      await fetch('/api/cart', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ productId }),
      });
      toast.success('Product added to cart!');
    } catch (error) {
      console.error('Error adding to cart:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-black mb-8">Products</h1>

        {/* Filters */}
        <div className="bg-gray-50 border-2 border-gray-200 p-4 sm:p-6 rounded-lg mb-8">
          <h2 className="text-lg sm:text-xl font-semibold mb-4">Filters</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-black mb-2">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 border-2 border-gray-300 rounded-md focus:outline-none focus:border-black"
              >
                <option value="">All Categories</option>
                <option value="electronics">Electronics</option>
                <option value="shoes">Shoes</option>
                <option value="shirt">Shirt</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-black mb-2">Min Price</label>
              <input
                type="number"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="w-full px-3 py-2 border-2 border-gray-300 rounded-md focus:outline-none focus:border-black"
                placeholder="0"
              />
            </div>
            <div className="sm:col-span-2 lg:col-span-1">
              <label className="block text-sm font-medium text-black mb-2">Max Price</label>
              <input
                type="number"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-full px-3 py-2 border-2 border-gray-300 rounded-md focus:outline-none focus:border-black"
                placeholder="1000"
              />
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div key={product.id} className="bg-white border-2 border-gray-200 rounded-lg p-4 sm:p-6 hover:border-black transition-colors">
              {product.image && (
                <div className="w-full h-32 mb-4 bg-gray-100 rounded-lg flex items-center justify-center">
                  <img src={product.image} alt={product.name} className="max-h-full max-w-full object-contain" />
                </div>
              )}
              <h3 className="text-lg sm:text-xl font-semibold text-black mb-2">{product.name}</h3>
              <p className="text-gray-600 mb-2 text-sm sm:text-base">{product.description}</p>
              <p className="text-xs sm:text-sm text-gray-500 mb-4 capitalize">{product.category}</p>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <span className="text-xl sm:text-2xl font-bold text-black">${product.price}</span>
                <button
                  onClick={() => addToCart(product.id)}
                  className="w-full sm:w-auto bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition-colors text-sm sm:text-base"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center text-gray-500 mt-8 text-lg">
            No products found matching your filters.
          </div>
        )}
      </div>
    </div>
  );
}