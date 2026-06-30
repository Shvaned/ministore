"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { ShoppingCart, AlertTriangle } from "lucide-react";
import type { Product } from "@/types/product";
import type { OrderErrorItem } from "@/types/order";
import { useCart } from "@/hooks/useCart";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { toast } from "sonner";
import { CartItemRow } from "./CartItem";
import { CartSummary } from "./CartSummary";
import { CheckoutOverlay } from "./CheckoutOverlay";
import { RecentOrders, saveOrder, type RecentOrder } from "./RecentOrders";

interface CartProps {
  productsById: Map<number, Product>;
}

type CheckoutState =
  | { phase: "idle" }
  | { phase: "loading" }
  | { phase: "success"; orderId: number; itemCount: number; total: number; items: { name: string; quantity: number; price: number }[] }
  | { phase: "error"; message: string; items: OrderErrorItem[] };

export function Cart({ productsById }: CartProps) {
  const { items, increaseQuantity, decreaseQuantity, removeItem, clearCart } =
    useCart();
  const router = useRouter();
  const [checkout, setCheckout] = useState<CheckoutState>({ phase: "idle" });
  const [viewOrder, setViewOrder] = useState<RecentOrder | null>(null);

  const cartProducts = items
    .map((item) => ({
      item,
      product: productsById.get(item.productId),
    }))
    .filter(
      (entry): entry is { item: (typeof items)[number]; product: Product } =>
        entry.product != null
    );

  const subtotal = cartProducts.reduce(
    (sum, { item, product }) => sum + Number(product.price) * item.quantity,
    0
  );

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);

  const handleCheckout = useCallback(async () => {
    if (items.length === 0 || checkout.phase === "loading") return;

    setCheckout({ phase: "loading" });

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map(({ productId, quantity }) => ({ productId, quantity })),
        }),
      });

      if (!res.ok) {
        const data = (await res.json()) as { error?: string; items?: OrderErrorItem[] };

        if (res.status === 409) {
          setCheckout({
            phase: "error",
            message: data.error ?? "Some items are no longer available.",
            items: data.items ?? [],
          });
          return;
        }

        toast.error(data.error ?? "Failed to place order.");
        setCheckout({ phase: "idle" });
        return;
      }

      const data = (await res.json()) as {
        success: boolean;
        orderId: number;
        message: string;
      };

      const orderItems = cartProducts.map(({ item, product }) => ({
        name: product.name,
        quantity: item.quantity,
        price: Number(product.price),
      }));

      saveOrder({
        orderId: data.orderId,
        itemCount: totalItems,
        total: subtotal,
        items: orderItems,
        createdAt: new Date().toISOString(),
      });

      setCheckout({
        phase: "success",
        orderId: data.orderId,
        itemCount: totalItems,
        total: subtotal,
        items: orderItems,
      });

      clearCart();
      toast.success(data.message);
      router.refresh();
    } catch {
      toast.error("Failed to connect. Please try again.");
      setCheckout({ phase: "idle" });
    }
  }, [items, checkout.phase, clearCart, totalItems, subtotal, router, cartProducts]);

  function getOrderedProductName(productId: number): string {
    return productsById.get(productId)?.name ?? `Product #${productId}`;
  }

  if (items.length === 0 && checkout.phase !== "success") {
    return (
      <>
        <div className="rounded-xl border border-neutral-200 bg-white shadow-sm">
          <EmptyState
            title="Your cart is empty."
            description="Browse products to get started."
            icon={<ShoppingCart size={40} strokeWidth={1.5} />}
            className="min-h-0 py-10"
          />
        </div>
        <RecentOrders onView={setViewOrder} />
      </>
    );
  }

  const isLoading = checkout.phase === "loading";

  return (
    <>
      <div className="rounded-xl border border-neutral-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-neutral-100 px-5 py-3">
          <h2 className="text-sm font-semibold text-neutral-900">Shopping Cart</h2>
          <button
            onClick={() => {
              clearCart();
              setCheckout({ phase: "idle" });
              toast.success("Cart cleared.");
            }}
            className="text-xs text-neutral-500 transition-colors hover:text-red-500"
          >
            Clear
          </button>
        </div>

        {checkout.phase === "error" && (
          <div className="mx-5 mt-4 rounded-lg border border-red-200 bg-red-50 p-3">
            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-red-800">
              <AlertTriangle size={16} />
              {checkout.message}
            </div>
            <ul className="space-y-1">
              {checkout.items.map((item) => (
                <li key={item.productId} className="text-xs text-red-700">
                  <span className="font-medium">
                    {getOrderedProductName(item.productId)}
                  </span>
                  {" — "}
                  Requested: {item.requested}, Available: {item.available}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="px-5">
          {cartProducts.map(({ item, product }) => (
            <CartItemRow
              key={item.productId}
              product={product}
              quantity={item.quantity}
              onIncrease={() => {
                if (item.quantity < product.stock) {
                  increaseQuantity(item.productId);
                }
              }}
              onDecrease={() => decreaseQuantity(item.productId)}
              onRemove={() => {
                removeItem(item.productId);
                toast.success("Removed from cart.");
              }}
            />
          ))}
        </div>

        <div className="space-y-3 px-5 pb-5">
          <CartSummary subtotal={subtotal} />
          <Button
            variant="primary"
            size="lg"
            disabled={isLoading}
            onClick={handleCheckout}
            className="w-full"
          >
            {isLoading ? "Placing Order..." : "Checkout"}
          </Button>
        </div>
      </div>

      <RecentOrders onView={setViewOrder} />

      {checkout.phase === "success" && (
        <CheckoutOverlay
          orderId={checkout.orderId}
          items={checkout.items}
          total={checkout.total}
          createdAt={new Date().toISOString()}
          onClose={() => setCheckout({ phase: "idle" })}
        />
      )}

      {viewOrder && (
        <CheckoutOverlay
          orderId={viewOrder.orderId}
          items={viewOrder.items}
          total={viewOrder.total}
          createdAt={viewOrder.createdAt}
          onClose={() => setViewOrder(null)}
        />
      )}
    </>
  );
}
