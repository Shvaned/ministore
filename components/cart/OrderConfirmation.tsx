import { CircleCheck } from "lucide-react";
import { formatPrice } from "@/lib/utils";

interface OrderConfirmationProps {
  orderId: number;
  itemCount: number;
  total: number;
}

export function OrderConfirmation({
  orderId,
  itemCount,
  total,
}: OrderConfirmationProps) {
  return (
    <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 shadow-sm">
      <div className="flex flex-col items-center gap-4 text-center">
        <CircleCheck className="text-emerald-500" size={44} strokeWidth={1.5} />
        <div>
          <h3 className="text-base font-semibold text-emerald-800">
            Order Placed
          </h3>
          <p className="mt-1 text-2xl font-bold tracking-tight text-emerald-900">
            Order #{orderId}
          </p>
        </div>
        <div className="flex items-center gap-4 text-sm font-medium text-emerald-700">
          <span>{itemCount} {itemCount === 1 ? "Item" : "Items"}</span>
          <span className="h-4 w-px bg-emerald-300" />
          <span>{formatPrice(total)}</span>
        </div>
        <p className="text-xs text-emerald-600">
          Continue shopping below.
        </p>
      </div>
    </div>
  );
}
