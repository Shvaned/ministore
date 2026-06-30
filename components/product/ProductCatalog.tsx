"use client";

import { useState, useMemo } from "react";
import type { Product } from "@/types/product";
import { FiltersBar } from "@/components/filters/FiltersBar";
import { ProductGrid } from "./ProductGrid";
import { ProductDetailModal } from "./ProductDetailModal";
import { Cart } from "@/components/cart/Cart";
import { EmptyState } from "@/components/ui/EmptyState";
import { Button } from "@/components/ui/Button";
import { RotateCcw } from "lucide-react";

interface ProductCatalogProps {
  products: Product[];
}

const INITIAL_FILTERS = {
  searchTerm: "",
  selectedCategory: "",
  minPrice: "",
  maxPrice: "",
  inStockOnly: false,
};

function parseNumber(value: string): number | null {
  if (value === "" || value === "-") return null;
  const num = Number(value);
  return isNaN(num) || num < 0 ? null : num;
}

export function ProductCatalog({ products }: ProductCatalogProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const productsById = useMemo(() => {
    const map = new Map<number, Product>();
    products.forEach((p) => map.set(p.id, p));
    return map;
  }, [products]);

  const availableCategories = useMemo(() => {
    const cats = new Set(products.map((p) => p.category));
    return Array.from(cats).sort();
  }, [products]);

  const filteredProducts = useMemo(() => {
    const min = parseNumber(minPrice);
    const max = parseNumber(maxPrice);

    return products.filter((product) => {
      if (searchTerm) {
        const q = searchTerm.toLowerCase();
        if (!product.name.toLowerCase().includes(q)) return false;
      }

      if (selectedCategory && product.category !== selectedCategory) {
        return false;
      }

      const priceNum = Number(product.price);

      if (min !== null && priceNum < min) return false;
      if (max !== null && priceNum > max) return false;

      if (inStockOnly && product.stock === 0) return false;

      return true;
    });
  }, [products, searchTerm, selectedCategory, minPrice, maxPrice, inStockOnly]);

  const allStats = useMemo(() => {
    const categories = new Set(products.map((p) => p.category));
    return {
      totalProducts: products.length,
      totalCategories: categories.size,
      totalInStock: products.reduce((sum, p) => sum + p.stock, 0),
    };
  }, [products]);

  function handleReset() {
    setSearchTerm(INITIAL_FILTERS.searchTerm);
    setSelectedCategory(INITIAL_FILTERS.selectedCategory);
    setMinPrice(INITIAL_FILTERS.minPrice);
    setMaxPrice(INITIAL_FILTERS.maxPrice);
    setInStockOnly(INITIAL_FILTERS.inStockOnly);
  }

  const hasFilters =
    searchTerm !== "" ||
    selectedCategory !== "" ||
    minPrice !== "" ||
    maxPrice !== "" ||
    inStockOnly;

  return (
    <div className="flex flex-col gap-6 xl:flex-row xl:items-start">
      <div className="min-w-0 flex-1">
        <div className="mb-10 flex items-center justify-center divide-x divide-neutral-200 rounded-xl border border-neutral-200 bg-white px-6 py-5 shadow-sm">
          <div className="flex-1 text-center">
            <p className="text-2xl font-bold tracking-tight text-neutral-900">
              {hasFilters ? `${filteredProducts.length} of ${allStats.totalProducts}` : allStats.totalProducts}
            </p>
            <p className="mt-0.5 text-xs font-medium uppercase tracking-wide text-neutral-500">
              Products
            </p>
          </div>
          <div className="flex-1 text-center">
            <p className="text-2xl font-bold tracking-tight text-neutral-900">
              {allStats.totalCategories}
            </p>
            <p className="mt-0.5 text-xs font-medium uppercase tracking-wide text-neutral-500">
              Categories
            </p>
          </div>
          <div className="flex-1 text-center">
            <p className="text-2xl font-bold tracking-tight text-neutral-900">
              {allStats.totalInStock}
            </p>
            <p className="mt-0.5 text-xs font-medium uppercase tracking-wide text-neutral-500">
              Available
            </p>
          </div>
        </div>

        <FiltersBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          selectedCategory={selectedCategory}
          categories={availableCategories}
          onCategoryChange={setSelectedCategory}
          minPrice={minPrice}
          maxPrice={maxPrice}
          onMinPriceChange={setMinPrice}
          onMaxPriceChange={setMaxPrice}
          inStockOnly={inStockOnly}
          onInStockChange={setInStockOnly}
          onReset={handleReset}
        />

        {filteredProducts.length === 0 ? (
          <EmptyState
            title="No products found."
            description="Try adjusting your filters."
            action={
              <Button variant="outline" size="md" onClick={handleReset} className="gap-2">
                <RotateCcw size={14} />
                Reset Filters
              </Button>
            }
          />
        ) : (
          <ProductGrid products={filteredProducts} onSelect={setSelectedProduct} />
        )}
      </div>

      <div className="xl:sticky xl:top-20 xl:w-80 xl:flex-shrink-0">
        <Cart productsById={productsById} />
      </div>

      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          relatedProducts={products
            .filter(
              (p) =>
                p.category === selectedProduct.category &&
                p.id !== selectedProduct.id
            )
            .slice(0, 3)}
          onSelectProduct={setSelectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
}
