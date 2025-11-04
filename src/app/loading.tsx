// src/app/loading.tsx

import Spinner from '@/components/Spinner';

// คอมโพเนนต์นี้จะถูกแสดงเมื่อมีการ Suspense ใน Route ใด ๆ ก็ตาม
export default function GlobalLoading() {
  // 👈 ใช้ Spinner ที่กำหนดให้จัดกึ่งกลางหน้าจอแล้ว
  return <Spinner />; 
}