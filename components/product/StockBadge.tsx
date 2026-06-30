import { cn } from "@/lib/utils";

interface StockBadgeProps {
  stock: number;
  className?: string;
}

export function StockBadge({ stock, className }: StockBadgeProps) {
  if (stock === 0) {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-700",
          className
        )}
      >
        <span className="h-2 w-2 rounded-full bg-red-500" />
        Out of Stock
      </span>
    );
  }

  if (stock === 1) {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700",
          className
        )}
      >
        <span className="h-2 w-2 rounded-full bg-amber-500" />
        Last Unit
      </span>
    );
  }

  if (stock <= 5) {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700",
          className
        )}
      >
        <span className="h-2 w-2 rounded-full bg-amber-500" />
        Only {stock} left
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700",
        className
      )}
    >
      <span className="h-2 w-2 rounded-full bg-emerald-500" />
      Available
    </span>
  );
}
