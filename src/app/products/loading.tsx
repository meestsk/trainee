// src/app/products/loading.tsx

import Spinner from '@/components/Spinner';
import ProductListSkeleton from '@/components/Spinner';

export default function LoadingProducts() {
  // เมื่อเข้าหน้าครั้งแรก อาจแสดง Spinner ก่อน
  // หรือแสดง Skeleton ทันทีก็ได้ (ซึ่งคุณทำอยู่แล้ว)
  
  // หากต้องการให้เห็นการหมุนที่ชัดเจนก่อนเข้าหน้า
  return <Spinner />; 
}