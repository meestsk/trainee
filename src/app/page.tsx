import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-dvh grid place-items-center p-6">
      <div className="text-center">
        <h1 className="text-3xl md:text-4xl font-bold">Store</h1>
        <Link href="/products" className="mt-6 inline-flex rounded-xl border px-5 py-2.5 hover:bg-gray-50">
          Go to Products →
        </Link>
      </div>
    </main>
  );
}
