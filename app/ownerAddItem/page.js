"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function AddItem() {
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    image: null,
  });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm({
      ...form,
      [name]: files ? files[0] : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const formData = new FormData();
      formData.append('name', form.name);
      formData.append('description', form.description);
      formData.append('price', form.price);
      formData.append('category', form.category);
      if (form.image) {
        formData.append('image', form.image);
      }

      const response = await fetch('/api/additem', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();
      
      if (result.success) {
        alert('Product added successfully!');
        setForm({
          name: "",
          description: "",
          price: "",
          category: "",
          image: null,
        });
        router.push('/products');
      } else {
        alert(result.error || 'Failed to add product');
      }
    } catch (error) {
      alert('Error adding product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-white to-purple-50 flex justify-center items-center p-6">
      <div className="w-full max-w-lg bg-white shadow-xl rounded-2xl p-8 border border-purple-200">
        <h2 className="text-3xl font-bold text-purple-700 text-center mb-6">
          Add New Item
        </h2>

        <form className="space-y-5" onSubmit={handleSubmit}>
          {/* Image */}
          <div>
            <label className="block text-purple-700 font-medium mb-2">
              Item Image
            </label>
            <input
              type="file"
              name="image"
              onChange={handleChange}
              className="w-full border border-purple-300 rounded-lg p-2 text-gray-600 focus:ring-2 focus:ring-purple-400"
            />
          </div>

          {/* Name */}
          <div>
            <label className="block text-purple-700 font-medium mb-2">
              Item Name
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter item name"
              className="w-full border border-purple-300 rounded-lg p-3 focus:ring-2 focus:ring-purple-400"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-purple-700 font-medium mb-2">
              Description
            </label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Enter description"
              className="w-full border border-purple-300 rounded-lg p-3 focus:ring-2 focus:ring-purple-400"
              rows="3"
              required
            />
          </div>

          {/* Price */}
          <div>
            <label className="block text-purple-700 font-medium mb-2">
              Price ($)
            </label>
            <input
              type="number"
              name="price"
              value={form.price}
              onChange={handleChange}
              placeholder="Enter price"
              className="w-full border border-purple-300 rounded-lg p-3 focus:ring-2 focus:ring-purple-400"
              required
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-purple-700 font-medium mb-2">
              Category
            </label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="w-full border border-purple-300 rounded-lg p-3 focus:ring-2 focus:ring-purple-400"
              required
            >
              <option value="">Select category</option>
              <option value="electronics">Electronics</option>
              <option value="shoes">Shoes</option>
              <option value="shirt">Shirt</option>
            </select>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-purple-400 text-white py-3 rounded-lg shadow-lg font-semibold text-lg"
          >
            {loading ? 'Adding...' : 'Add Item'}
          </Button>
        </form>
      </div>
    </div>
  );
}
