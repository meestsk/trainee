
"use client"; 

import { useEffect } from 'react';
import Link from 'next/link';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void; // ฟังก์ชันสำหรับลองโหลดข้อมูลใหม่
}

export default function ProductDetailError({ error, reset }: ErrorProps) {
  useEffect(() => {
    // 💡 สิ่งสำคัญ: ควร Log ข้อผิดพลาดนี้ใน Server Console เพื่อดูรายละเอียด
    console.error('Product Detail Fetch Error:', error); 
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] p-8">
      <div className="text-center bg-yellow-50 border border-yellow-300 p-10 rounded-xl shadow-2xl">
        <h2 className="text-3xl font-bold text-yellow-700 mb-4">❌ ไม่สามารถแสดงรายละเอียดสินค้าได้</h2>
        <p className="text-gray-700 mb-6 font-medium">
          สาเหตุ: ระบบไม่สามารถเชื่อมต่อหรือรับข้อมูลที่ถูกต้องได้
        </p>
        <p className="text-sm text-gray-500 mb-6 italic">
          Error Message: {error.message}
        </p>
        <div className="space-x-4">
            {/* ปุ่มลองโหลดซ้ำ: เรียกฟังก์ชัน reset() ของ Next.js */}
            <button
                className="bg-red-500 text-white py-3 px-6 rounded-lg hover:bg-red-600 transition font-semibold"
                onClick={() => reset()}
            >
                ลองโหลดซ้ำ
            </button>
            {/* ปุ่มกลับหน้า List */}
            <Link 
                href="/products" 
                className="bg-gray-500 text-white py-3 px-6 rounded-lg hover:bg-gray-600 inline-block transition font-semibold"
            >
                กลับไปหน้าสินค้า
            </Link>
        </div>
      </div>
    </div>
  );
}