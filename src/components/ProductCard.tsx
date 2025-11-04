"user client";

import Link from "next/link";
import Image from "next/image";
import { Product } from "@/types/product";

export default function ProductCard({ product }: { product: Product }) {
    return(
        <div className="group rounded-2xl border shadow-sm hover:shadow-md transition p-4 flex flex-col">
            <div className="relative w-full aspect-square">
                <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-cover rounded-2xl"
                />
            </div>
            <h3 className="mt-3 line-clamp-2 font-medium">{product.title}</h3>
            <p className="mt-2 text-lg font-medium">{product.price}</p>
            <Link href={`/products/${product.id}`} 
            className="mt-3 inline-flex items-center justify-center rounded-xl border px-4 py-2 text-sm font-medium hover:bg-gray-50">
                View Product
            </Link>
        </div>
    )
}