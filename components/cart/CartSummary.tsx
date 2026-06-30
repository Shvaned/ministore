import { formatPrice } from "@/lib/utils";

interface CartSummaryProps {
  subtotal: number;
}

export function CartSummary({ subtotal }: CartSummaryProps) {
  return (
    <div className="border-t border-neutral-200 pt-4">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-neutral-700">Subtotal</span>
        <span className="text-xl font-bold tracking-tight text-neutral-900">
          {formatPrice(subtotal)}
        </span>
      </div>
    </div>
  );
}
