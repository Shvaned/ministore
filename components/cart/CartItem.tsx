import { Trash2 } from "lucide-react";
import type { Product } from "@/types/product";
import { formatPrice } from "@/lib/utils";
import { QuantitySelector } from "./QuantitySelector";

interface CartItemRowProps {
  product: Product;
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
  onRemove: () => void;
}

export function CartItemRow({
  product,
  quantity,
  onIncrease,
  onDecrease,
  onRemove,
}: CartItemRowProps) {
  const priceNum = Number(product.price);
  const subtotal = priceNum * quantity;

  return (
    <div className="flex gap-3 border-b border-neutral-100 py-5 last:border-0">
      <div className="min-w-0 flex-1">
        <h4 className="text-sm font-semibold leading-snug text-neutral-900">
          {product.name}
        </h4>
        <p className="mb-3 text-xs text-neutral-500">
          {formatPrice(product.price)} each
        </p>
        <div className="flex items-center justify-between">
          <QuantitySelector
            quantity={quantity}
            maxStock={product.stock}
            onIncrease={onIncrease}
            onDecrease={onDecrease}
          />
          <span className="text-sm font-bold text-neutral-900">
            {formatPrice(subtotal)}
          </span>
        </div>
      </div>
      <button
        onClick={onRemove}
        aria-label={`Remove ${product.name} from cart`}
        className="mt-0.5 flex-shrink-0 rounded p-1 text-neutral-400 transition-colors hover:bg-red-50 hover:text-red-500"
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
}
