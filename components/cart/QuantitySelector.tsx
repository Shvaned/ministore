import { Minus, Plus } from "lucide-react";

interface QuantitySelectorProps {
  quantity: number;
  maxStock: number;
  onIncrease: () => void;
  onDecrease: () => void;
}

export function QuantitySelector({
  quantity,
  maxStock,
  onIncrease,
  onDecrease,
}: QuantitySelectorProps) {
  const atMax = quantity >= maxStock;

  return (
    <div className="inline-flex items-center rounded-lg border border-neutral-200 bg-white">
      <button
        onClick={onDecrease}
        aria-label="Decrease quantity"
        className="flex h-8 w-8 items-center justify-center rounded-l-lg text-neutral-600 transition-colors hover:bg-neutral-100"
      >
        <Minus size={14} />
      </button>
      <span className="flex h-8 min-w-[2rem] items-center justify-center border-x border-neutral-200 px-2 text-sm font-medium text-neutral-900">
        {quantity}
      </span>
      <button
        onClick={onIncrease}
        disabled={atMax}
        aria-label="Increase quantity"
        className="flex h-8 w-8 items-center justify-center rounded-r-lg text-neutral-600 transition-colors hover:bg-neutral-100 disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <Plus size={14} />
      </button>
    </div>
  );
}
