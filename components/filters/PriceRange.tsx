interface PriceRangeProps {
  minPrice: string;
  maxPrice: string;
  onMinChange: (value: string) => void;
  onMaxChange: (value: string) => void;
}

export function PriceRange({
  minPrice,
  maxPrice,
  onMinChange,
  onMaxChange,
}: PriceRangeProps) {
  return (
    <div className="flex items-center gap-2">
      <input
        type="number"
        value={minPrice}
        onChange={(e) => onMinChange(e.target.value)}
        placeholder="Min ₹"
        aria-label="Minimum price in INR"
        min="0"
        className="w-full rounded-lg border border-neutral-200 bg-white py-2 px-3 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-300 focus:outline-none focus:ring-2 focus:ring-neutral-200"
      />
      <span className="text-sm text-neutral-400">-</span>
      <input
        type="number"
        value={maxPrice}
        onChange={(e) => onMaxChange(e.target.value)}
        placeholder="Max ₹"
        aria-label="Maximum price in INR"
        min="0"
        className="w-full rounded-lg border border-neutral-200 bg-white py-2 px-3 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-300 focus:outline-none focus:ring-2 focus:ring-neutral-200"
      />
    </div>
  );
}
