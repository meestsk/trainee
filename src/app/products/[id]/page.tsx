
import { getProductDetail } from "@/lib/api"; 
import { notFound } from "next/navigation";
import Link from "next/link";
import ProductDetail from "@/components/ProductDetail";

interface ProductDetailPageProps {
  params: {
    id: string; 
  };
}

export default async function ProductDetailPage({ params }: 
  ProductDetailPageProps) {
  let product;
  
  const resolvedParams = await params; // 👈 ใช้ตัวแปรช่วย
  const id = resolvedParams.id;

  if (!id) {
    notFound(); 
  }

  try {
    product = await getProductDetail(id); 
  } catch (error) {
    if (error instanceof Error && error.message.includes('Product not found (404)')) {
        notFound(); 
    }
    throw error; 
  }
  
  return (
    <main className="px-4 md:px-8 lg:px-12 py-8">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl md:text-2xl font-semibold">Product Detail</h2>
        <Link href="/products" className="rounded-xl border px-4 py-2 text-sm hover:bg-gray-50">
          ← Back to Products
        </Link>
      </div>
      
      {/* ใช้ Client Component เพื่อแสดงรายละเอียดสินค้า */}
      <ProductDetail product={product} /> 
    </main>
  );
}