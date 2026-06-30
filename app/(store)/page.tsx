import type { Product } from "@/types/product";
import { ProductCatalog } from "@/components/product/ProductCatalog";
import { EmptyState } from "@/components/ui/EmptyState";

export default async function HomePage() {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

  let products: Product[] = [];
  let error: string | null = null;

  try {
    const res = await fetch(`${baseUrl}/api/products`);
    if (!res.ok) throw new Error("Failed to fetch");
    const data = (await res.json()) as { products: Product[] };
    products = data.products;
  } catch {
    error = "Failed to fetch products.";
  }

  return (
    <>
      <section className="mb-10">
        <h1 className="mb-2 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
          DentalKart Mini Storefront
        </h1>
        <p className="text-base text-neutral-500">
          Browse professional dental supplies.
        </p>
      </section>

      {error && !products.length ? (
        <EmptyState title="Failed to load products." description={error} />
      ) : products.length === 0 ? (
        <EmptyState />
      ) : (
        <ProductCatalog products={products} />
      )}
    </>
  );
}
