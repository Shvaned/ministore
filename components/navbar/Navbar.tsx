"use client";

import { ShoppingCart, Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/hooks/useCart";

export function Navbar() {
  const { totalItems } = useCart();

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5">
          <Stethoscope className="text-neutral-700" size={24} strokeWidth={2} />
          <span className="text-lg font-semibold tracking-tight text-neutral-900">
            DentalKart
          </span>
        </div>

        <Button
          variant="ghost"
          size="md"
          disabled
          aria-label="Shopping cart"
          className="gap-2"
        >
          <ShoppingCart size={18} />
          Cart ({totalItems})
        </Button>
      </div>
    </header>
  );
}
