// src/app/products/error.tsx

"use client";

import { useEffect } from 'react';
import Link from 'next/link'; // Import Link

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ProductListError({ error, reset }: ErrorProps) {
  useEffect(() => {
    // Log error for debugging
    console.error('List Page Error:', error); 
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] p-8">
      <div className="text-center bg-red-50 border border-red-300 p-10 rounded-xl shadow-2xl">
        <h2 className="text-3xl font-bold text-red-700 mb-4">❌ ไม่สามารถโหลดรายการสินค้า</h2>
        <p className="text-gray-700 mb-6 font-medium">
          ระบบพบข้อผิดพลาด: {error.message}. กรุณาลองใหม่ในภายหลัง.
        </p>
        <div className="space-x-4">
            <button
                className="bg-red-500 text-white py-3 px-6 rounded-lg hover:bg-red-600 transition font-semibold"
                onClick={() => reset()} // พยายามโหลดข้อมูลใหม่
            >
                ลองโหลดซ้ำ
            </button>
            <Link 
                href="/" // ลิงก์กลับไปหน้า Home
                className="bg-gray-500 text-white py-3 px-6 rounded-lg hover:bg-gray-600 inline-block transition font-semibold"
            >
                กลับหน้าหลัก
            </Link>
        </div>
      </div>
    </div>
  );
}