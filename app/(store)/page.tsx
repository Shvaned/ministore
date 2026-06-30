import type { Product } from "@/types/product";
import { prisma } from "@/lib/prisma";
import { ProductCatalog } from "@/components/product/ProductCatalog";
import { ErrorRetry } from "@/components/ui/ErrorRetry";

export default async function HomePage() {
  let products: Product[] | null = null;
  let error: string | null = null;

  try {
    const rows = await prisma.product.findMany({
      orderBy: { name: "asc" },
    });
    products = rows.map((p) => ({
      ...p,
      price: p.price.toString(),
    }));
  } catch {
    error = "Unable to load products.";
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

      {error ? (
        <ErrorRetry message={error} />
      ) : !products || products.length === 0 ? (
        <ErrorRetry message="No products found. Please seed the database." />
      ) : (
        <ProductCatalog products={products} />
      )}
    </>
  );
}
