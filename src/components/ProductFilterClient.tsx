// src/components/ProductFilterClient.tsx

"use client";

import { useState, useMemo, useEffect } from 'react'; // 👈 เพิ่ม useEffect
import ProductCard from '@/components/ProductCard';
import { Product } from '@/types/product';

interface ProductFilterClientProps {
  products: Product[];
  categories: string[];
}

export default function ProductFilterClient({ products, categories }: ProductFilterClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchTermInput, setSearchTermInput] = useState<string>('');       // 👈 State สำหรับ Input โดยตรง
  const [searchTermDebounced, setSearchTermDebounced] = useState<string>(''); // 👈 State สำหรับการค้นหาจริง (Debounced)

  // 1. ⚙️ Debounce Logic (หน่วงเวลา 300ms)
  useEffect(() => {
    // กำหนด Timeout เพื่ออัปเดต Search Term จริง
    const handler = setTimeout(() => {
      setSearchTermDebounced(searchTermInput);
    }, 300); // 300 มิลลิวินาที

    // Cleanup function: ล้าง Timeout เก่า ถ้า Input มีการเปลี่ยนแปลงอีกครั้ง
    return () => {
      clearTimeout(handler);
    };
  }, [searchTermInput]); // 👈 Trigger เมื่อ Input เปลี่ยนเท่านั้น

  const filteredProducts = useMemo(() => {
    let result = products;

    if (selectedCategory !== 'all') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // 2. 🔍 ใช้ searchTermDebounced ในการกรองข้อมูล
    if (searchTermDebounced) {
      const lowerSearchTerm = searchTermDebounced.toLowerCase();
      result = result.filter(p => 
        p.title.toLowerCase().includes(lowerSearchTerm) || 
        p.description.toLowerCase().includes(lowerSearchTerm)
      );
    }

    return result;
  }, [products, selectedCategory, searchTermDebounced]); // 👈 เปลี่ยน Dependency เป็น searchTermDebounced

  return (
    <div className="space-y-6">
      
      {/* Search Input & Category Filter */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-white p-4 rounded-lg shadow-md">
        
        {/* Search Input */}
        <input
          type="text"
          placeholder="Search products by name or description..."
          className="w-full md:w-2/3 p-2.5 border rounded-lg focus:ring-blue-500 focus:border-blue-500"
          value={searchTermInput} // 👈 ใช้ searchTermInput สำหรับแสดงผลในช่อง
          onChange={(e) => setSearchTermInput(e.target.value)} // 👈 อัปเดต Input State ทันที
        />
        
        {/* Filter Dropdown */}
        <select
          className="w-full md:w-1/3 p-2.5 border rounded-lg bg-white"
          value={selectedCategory}
          onChange={(e) => {
            setSelectedCategory(e.target.value);
            setSearchTermInput(''); // Clear Input state เมื่อ Filter
          }}
        >
          <option value="all">All Categories</option>
          {categories.map(category => (
            <option key={category} value={category}>{category.charAt(0).toUpperCase() + category.slice(1)}</option>
          ))}
        </select>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center p-10 bg-gray-50 rounded-lg">
          <p className="text-xl font-medium text-gray-600">No products found matching your criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}