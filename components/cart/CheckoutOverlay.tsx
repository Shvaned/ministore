"use client";

import { useEffect, useRef } from "react";
import { CircleCheck, Printer, X } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { formatOrderDate } from "@/lib/date";

interface OrderItem {
  name: string;
  quantity: number;
  price: number;
}

interface CheckoutOverlayProps {
  orderId: number;
  items: OrderItem[];
  total: number;
  createdAt: string;
  onClose: () => void;
}

export function CheckoutOverlay({
  orderId,
  items,
  total,
  createdAt,
  onClose,
}: CheckoutOverlayProps) {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  function handlePrint() {
    window.print();
  }

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm p-4"
      onClick={(e) => {
        if (e.target === overlayRef.current) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label={`Order #${orderId} receipt`}
    >
      <div className="receipt w-full max-w-md animate-in rounded-xl border border-neutral-200 bg-white p-6 shadow-lg">
        {/* Print header */}
        <div className="hidden print:mb-6 print:block print:text-center">
          <h2 className="text-xl font-bold">DentalKart Mini Storefront</h2>
          <p className="text-sm text-neutral-500">Order Receipt</p>
        </div>

        {/* Screen header */}
        <div className="flex items-start justify-between print:hidden">
          <div />
          <button
            onClick={onClose}
            aria-label="Close receipt"
            className="rounded p-1 text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-600"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex flex-col items-center gap-2 text-center print:mt-2">
          <CircleCheck
            className="text-emerald-500"
            size={44}
            strokeWidth={1.5}
          />
          <h3 className="text-base font-semibold text-neutral-900 print:text-black">
            Order Placed Successfully
          </h3>
          <p className="text-2xl font-bold tracking-tight text-neutral-900 print:text-black">
            Order #{orderId}
          </p>
          <p className="text-xs text-neutral-400 print:text-neutral-500">
            {formatOrderDate(createdAt)}
          </p>
        </div>

        <div className="mt-5 border-t border-neutral-100 pt-4 print:border-neutral-300">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-neutral-500">
            Purchased Items
          </p>
          <div className="space-y-2.5">
            {items.map((item, i) => (
              <div
                key={i}
                className="flex items-center justify-between text-sm"
              >
                <span className="text-neutral-700 print:text-black">
                  {item.name}{" "}
                  <span className="text-neutral-400 print:text-neutral-500">
                    x{item.quantity}
                  </span>
                </span>
                <span className="font-medium text-neutral-900 print:text-black">
                  {formatPrice(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 border-t border-neutral-100 pt-3 print:border-neutral-300">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-neutral-700 print:text-black">
              Total
            </span>
            <span className="text-lg font-bold tracking-tight text-neutral-900 print:text-black">
              {formatPrice(total)}
            </span>
          </div>
        </div>

        <div className="mt-6 flex gap-3 print:hidden">
          <button
            onClick={handlePrint}
            className="flex h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-neutral-200 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50"
          >
            <Printer size={16} />
            Print Receipt
          </button>
          <button
            onClick={onClose}
            className="flex h-11 flex-1 items-center justify-center rounded-lg bg-neutral-900 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}
