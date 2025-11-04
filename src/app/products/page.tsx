import Link from "next/link";
import Image from "next/image";
import { Product } from "@/types/product";

async function getProducts(): Promise<Product[]> {
  const res = await fetch("https://fakestoreapi.com/products", {
    next: { revalidate: 60 },
    method: "GET",
  });
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
}

export default async function ProductsPage() {
  const data = await getProducts();

  return (
    <main className="px-4 md:px-8 lg:px-12 py-8">
      <h1 className="text-2xl font-semibold mb-6">Products</h1>

      <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {data.map((p) => (
          <div key={p.id} className="group rounded-2xl border shadow-sm hover:shadow-md transition p-4 flex flex-col">
            <div className="relative w-full aspect-square">
              <Image src={p.image} alt={p.title} fill className="object-contain p-4 group-hover:scale-105 transition" />
            </div>
            <h3 className="mt-3 line-clamp-2 font-medium">{p.title}</h3>
            <p className="mt-2 text-lg font-semibold">${p.price.toFixed(2)}</p>
            <Link href={`/products/${p.id}`} className="mt-3 inline-flex justify-center rounded-xl border px-4 py-2 text-sm hover:bg-gray-50">
              View Detail
            </Link>
          </div>
        ))}
      </section>
    </main>
  );
}
