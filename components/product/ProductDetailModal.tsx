"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import type { Product } from "@/types/product";
import { formatPrice } from "@/lib/utils";
import { CATEGORY_ICONS, CATEGORY_HERO_COLORS } from "@/lib/constants";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { useCart } from "@/hooks/useCart";
import { toast } from "sonner";
import { getProductDetail } from "@/lib/descriptions";
import { StockBadge } from "./StockBadge";

interface ProductDetailModalProps {
  product: Product;
  relatedProducts: Product[];
  onSelectProduct: (product: Product) => void;
  onClose: () => void;
}

export function ProductDetailModal({
  product,
  relatedProducts,
  onSelectProduct,
  onClose,
}: ProductDetailModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const [animating, setAnimating] = useState(false);
  const [displayedProduct, setDisplayedProduct] = useState(product);

  const { items, addItem, updateQuantity } = useCart();
  const cartItem = items.find((i) => i.productId === displayedProduct.id);
  const cartQuantity = cartItem?.quantity ?? 0;
  const atMax = cartQuantity >= displayedProduct.stock;
  const outOfStock = displayedProduct.stock === 0;

  const detail = getProductDetail(displayedProduct.name);
  const icon = CATEGORY_ICONS[displayedProduct.category] ?? "Package";
  const heroBg = CATEGORY_HERO_COLORS[displayedProduct.category] ?? "bg-neutral-50";

  useEffect(() => {
    previousFocusRef.current = document.activeElement as HTMLElement;
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
      previousFocusRef.current?.focus();
    };
  }, [onClose]);

  function switchToProduct(p: Product) {
    if (p.id === displayedProduct.id) return;
    setAnimating(true);
    setTimeout(() => {
      setDisplayedProduct(p);
      onSelectProduct(p);
      setAnimating(false);
    }, 150);
  }

  function handleAddToCart() {
    if (atMax) return;
    addItem(displayedProduct.id);
    toast.success("Added to cart.");
  }

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/30 backdrop-blur-sm p-4 py-8"
      onClick={(e) => {
        if (e.target === overlayRef.current) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label={`Details for ${displayedProduct.name}`}
    >
      <div
        className={`animate-in w-full max-w-lg rounded-xl border border-neutral-200 bg-white shadow-xl ${animating ? "opacity-0 scale-95" : "opacity-100 scale-100"}`}
        style={{ transition: "opacity 150ms ease-out, transform 150ms ease-out" }}
      >
        {/* Close button */}
        <div className="flex justify-end px-5 pt-4">
          <button
            onClick={onClose}
            aria-label="Close details"
            className="rounded p-1 text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-600"
          >
            <X size={20} />
          </button>
        </div>

        {/* Hero area */}
        <div className={`mx-5 flex flex-col items-center rounded-xl ${heroBg} px-6 py-6`}>
          <DynamicIcon name={icon} size={56} className="text-neutral-600" />
          <h3 className="mt-3 text-sm font-semibold text-neutral-500">
            {displayedProduct.category}
          </h3>
        </div>

        <div className="px-6 pb-6">
          {/* Name & Price */}
          <div className="mt-5 text-center">
            <h2 className="text-xl font-bold leading-snug text-neutral-900">
              {displayedProduct.name}
            </h2>
            <p className="mt-2 text-2xl font-bold tracking-tight text-neutral-900">
              {formatPrice(displayedProduct.price)}
            </p>
            <div className="mt-3 flex items-center justify-center gap-2">
              <StockBadge stock={displayedProduct.stock} />
            </div>
            {displayedProduct.stock > 0 && displayedProduct.stock <= 5 && (
              <p className="mt-2 text-xs font-medium text-amber-600">
                Selling fast. Secure yours before it becomes unavailable.
              </p>
            )}
          </div>

          {/* Description */}
          <p className="mt-5 text-sm leading-relaxed text-neutral-600">
            {detail.description}
          </p>

          {/* Highlights */}
          <div className="mt-5 flex flex-wrap gap-2">
            {detail.highlights.map((hl) => (
              <span
                key={hl}
                className="inline-flex items-center rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-[11px] font-medium text-neutral-600"
              >
                {hl}
              </span>
            ))}
          </div>

          {/* Specifications */}
          <div className="mt-5 rounded-lg border border-neutral-100 bg-neutral-50 p-4">
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wide text-neutral-500">
              Specifications
            </h4>
            <div className="space-y-2.5">
              <SpecRow label="Category" value={displayedProduct.category} />
              <SpecRow label="Clinical Area" value={detail.suitableFor} />
              <SpecRow label="Package" value={detail.package_} />
              <SpecRow label="Manufacturer" value={detail.manufacturer} />
              <SpecRow label="Usage" value={detail.usage} />
              <SpecRow label="Availability" value={displayedProduct.stock === 0 ? "Out of Stock" : displayedProduct.stock <= 5 ? `Only ${displayedProduct.stock} remaining` : "Available"} />
            </div>
          </div>

          {/* Add to Cart */}
          <div className="mt-6">
            {outOfStock ? (
              <button
                disabled
                className="h-12 w-full rounded-lg border border-red-200 bg-red-50 text-sm font-medium text-red-600 opacity-70"
              >
                Out of Stock
              </button>
            ) : cartQuantity > 0 ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    if (cartQuantity <= 1) return;
                    updateQuantity(displayedProduct.id, cartQuantity - 1);
                  }}
                  disabled={cartQuantity <= 1}
                  aria-label="Decrease quantity"
                  className="flex h-12 w-12 items-center justify-center rounded-lg border border-neutral-200 text-neutral-600 transition-colors hover:bg-neutral-50 disabled:opacity-40"
                >
                  -
                </button>
                <span className="flex h-12 min-w-[4rem] items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50 px-4 text-sm font-semibold">
                  {cartQuantity}
                </span>
                <button
                  onClick={() => {
                    if (atMax) return;
                    updateQuantity(displayedProduct.id, cartQuantity + 1);
                    toast.success("Added to cart.");
                  }}
                  disabled={atMax}
                  aria-label="Increase quantity"
                  className="flex h-12 w-12 items-center justify-center rounded-lg border border-neutral-200 text-neutral-600 transition-colors hover:bg-neutral-50 disabled:opacity-40"
                >
                  +
                </button>
              </div>
            ) : (
              <button
                onClick={handleAddToCart}
                className="h-12 w-full rounded-lg bg-neutral-900 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
              >
                Add to Cart
              </button>
            )}
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="mt-8 border-t border-neutral-100 pt-6">
              <h4 className="mb-3 text-xs font-semibold uppercase tracking-wide text-neutral-500">
                Related Products
              </h4>
              <div className="grid grid-cols-3 gap-3">
                {relatedProducts.map((rp) => (
                  <button
                    key={rp.id}
                    onClick={() => switchToProduct(rp)}
                    className="rounded-lg border border-neutral-100 p-3 text-left transition-all hover:border-neutral-200 hover:shadow-sm"
                  >
                    <div className="mb-1 flex justify-center text-neutral-300">
                      <DynamicIcon name={CATEGORY_ICONS[rp.category] ?? "Package"} size={24} />
                    </div>
                    <p className="line-clamp-2 text-xs font-medium leading-tight text-neutral-700">
                      {rp.name}
                    </p>
                    <p className="mt-1 text-xs font-bold text-neutral-900">
                      {formatPrice(rp.price)}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function SpecRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 text-sm">
      <span className="flex-shrink-0 text-neutral-500">{label}</span>
      <span className="text-right font-medium text-neutral-900">{value}</span>
    </div>
  );
}
