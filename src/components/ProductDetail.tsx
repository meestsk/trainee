// src/components/ProductDetail.tsx

"use client";

import Image from "next/image";
import { Product } from "@/types/product";

export default function ProductDetail({ product }: { product: Product }) {
    // ฟังก์ชันช่วยในการสร้างดาว (Star Rating)
    const renderStars = (rate: number) => {
        const fullStars = Math.floor(rate);
        const hasHalfStar = rate % 1 >= 0.5;
        const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
        
        return (
            <div className="flex items-center text-yellow-500">
                {'★'.repeat(fullStars)}
                {hasHalfStar && '½'}
                <span className="text-gray-300">{'★'.repeat(emptyStars)}</span>
            </div>
        );
    };

    return (
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 lg:gap-16">
            {/* 1. รูปสินค้า (ซ้าย) */}
            <div className="relative w-full aspect-square rounded-2xl border p-4 bg-white shadow-lg">
                <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-contain rounded-2xl"
                    sizes="(max-width: 768px) 100vw, 50vw"
                />
            </div>

            {/* 2. รายละเอียด, CTA & Trust Elements (ขวา) */}
            <div className="flex flex-col">
                {/* ชื่อสินค้า */}
                <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">{product.title}</h1>

                {/* หมวดหมู่ */}
                <span className="mt-3 inline-block rounded-full bg-gray-100 px-4 py-1.5 text-sm font-medium text-gray-700">
                    {product.category}
                </span>

                {/* 🌟 Rating & Reviews (NEW) */}
                <div className="mt-3 flex items-center space-x-3 pb-4 border-b">
                    {renderStars(product.rating.rate)}
                    <span className="text-lg font-bold text-yellow-600">
                        {product.rating.rate.toFixed(1)}
                    </span>
                    <span className="text-sm text-gray-500">
                        ({product.rating.count} reviews)
                    </span>
                </div>

                {/* ราคา */}
                <p className="mt-4 text-4xl font-bold text-indigo-600">
                    ${product.price.toFixed(2)}
                </p>

                {/* 🛍️ Quantity & CTA Buttons (NEW & IMPROVED) */}
                <div className="mt-8 pt-4 border-t">
                    <div className="flex items-center space-x-4 mb-6">
                        <label htmlFor="quantity" className="text-lg font-semibold text-gray-700">จำนวน:</label>
                        <input 
                            type="number" 
                            id="quantity" 
                            defaultValue={1} 
                            min={1} 
                            className="w-20 rounded-lg border p-2 text-center text-lg font-medium"
                        />
                    </div>
                    
                    <div className="flex flex-col space-y-3">
                        <button className="w-full rounded-xl bg-indigo-600 px-6 py-3.5 text-xl font-bold text-white transition hover:bg-indigo-700 shadow-xl shadow-indigo-200">
                             เพิ่มลงในตะกร้า
                        </button>
                        <button className="w-full rounded-xl border border-indigo-600 bg-white px-6 py-3.5 text-xl font-bold text-indigo-600 transition hover:bg-indigo-50">
                             สั่งซื้อทันที
                        </button>
                    </div>
                </div>

                {/* 🚚 Trust Elements (NEW) */}
                <div className="mt-8 space-y-3 rounded-xl bg-green-50 p-4 border border-green-200">
                    <div className="flex items-center space-x-2">
                        <span className="text-green-600 text-xl">✅</span>
                        <p className="text-sm text-gray-700 font-medium">
                            **รับประกันคืนเงิน 30 วัน** ไม่มีคำถาม!
                        </p>
                    </div>
                    <div className="flex items-center space-x-2">
                        <span className="text-indigo-600 text-xl">🚀</span>
                        <p className="text-sm text-gray-700 font-medium">
                            **จัดส่งฟรี** ทั่วประเทศสำหรับรายการนี้
                        </p>
                    </div>
                </div>
            </div>

            {/* 3. รายละเอียดสินค้า (ขยายเต็ม Grid ด้านล่าง) */}
            <div className="md:col-span-2 mt-8 border-t pt-8">
                <h3 className="text-2xl font-bold text-gray-800">รายละเอียดสินค้าทั้งหมด</h3>
                <p className="mt-4 text-gray-700 leading-relaxed whitespace-pre-line">
                    {product.description}
                </p>
            </div>
        </div>
    );
}