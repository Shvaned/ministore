"use client";

import type { Product } from "@/types/product";
import { formatPrice } from "@/lib/utils";
import { Card } from "@/components/ui/Card";
import { useCart } from "@/hooks/useCart";
import { toast } from "sonner";
import { CategoryBadge } from "./CategoryBadge";
import { StockBadge } from "./StockBadge";

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
}

export function ProductCard({ product, onSelect }: ProductCardProps) {
  const { items, addItem, updateQuantity } = useCart();

  const cartItem = items.find((i) => i.productId === product.id);
  const cartQuantity = cartItem?.quantity ?? 0;
  const atMax = cartQuantity >= product.stock;
  const outOfStock = product.stock === 0;

  function handleAddToCart(e: React.MouseEvent) {
    e.stopPropagation();
    if (atMax) return;
    addItem(product.id);
    toast.success("Added to cart.");
  }

  return (
    <Card
      className="flex cursor-pointer flex-col p-5"
      onClick={() => onSelect(product)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(product);
        }
      }}
    >
      <CategoryBadge category={product.category} className="mb-3" />

      <h3 className="mb-3 line-clamp-2 text-base font-semibold leading-snug text-neutral-900">
        {product.name}
      </h3>

      <p className="mb-3 text-2xl font-bold tracking-tight text-neutral-900">
        {formatPrice(product.price)}
      </p>

      <div className="mb-3">
        <StockBadge stock={product.stock} />
      </div>

      {product.stock > 0 && product.stock <= 5 && (
        <p className="mb-4 text-xs font-medium text-amber-600">
          Selling fast — Secure yours before it sells out.
        </p>
      )}

      <div className="mt-auto border-t border-neutral-100 pt-4">
        {outOfStock ? (
          <button
            disabled
            onClick={(e) => e.stopPropagation()}
            aria-label={`${product.name} is out of stock`}
            className="h-11 w-full rounded-lg border border-red-200 bg-red-50 text-sm font-medium text-red-600 opacity-70"
          >
            Out of Stock
          </button>
        ) : cartQuantity > 0 ? (
          <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => {
                if (cartQuantity <= 1) return;
                updateQuantity(product.id, cartQuantity - 1);
              }}
              disabled={cartQuantity <= 1}
              aria-label={`Decrease quantity of ${product.name}`}
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-neutral-200 text-neutral-600 transition-colors hover:bg-neutral-50 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <span className="text-lg">-</span>
            </button>
            <span className="flex h-11 min-w-[3.5rem] items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50 px-3 text-sm font-semibold text-neutral-900">
              {cartQuantity}
            </span>
            <button
              onClick={() => {
                if (atMax) return;
                updateQuantity(product.id, cartQuantity + 1);
                toast.success("Added to cart.");
              }}
              disabled={atMax}
              aria-label={`Increase quantity of ${product.name}`}
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-neutral-200 text-neutral-600 transition-colors hover:bg-neutral-50 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <span className="text-lg">+</span>
            </button>
          </div>
        ) : (
          <button
            onClick={handleAddToCart}
            aria-label={`Add ${product.name} to cart`}
            className="h-11 w-full rounded-lg border border-neutral-200 bg-white text-sm font-medium text-neutral-700 transition-all duration-200 hover:border-neutral-300 hover:bg-neutral-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 focus-visible:ring-offset-2"
          >
            Add to Cart
          </button>
        )}
      </div>
    </Card>
  );
}
