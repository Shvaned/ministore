import { SearchInput } from "./SearchInput";
import { CategorySelect } from "./CategorySelect";
import { PriceRange } from "./PriceRange";
import { InStockToggle } from "./InStockToggle";
import { ResetFiltersButton } from "./ResetFiltersButton";

interface FiltersBarProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  selectedCategory: string;
  categories: string[];
  onCategoryChange: (value: string) => void;
  minPrice: string;
  maxPrice: string;
  onMinPriceChange: (value: string) => void;
  onMaxPriceChange: (value: string) => void;
  inStockOnly: boolean;
  onInStockChange: (checked: boolean) => void;
  onReset: () => void;
}

export function FiltersBar({
  searchTerm,
  onSearchChange,
  selectedCategory,
  categories,
  onCategoryChange,
  minPrice,
  maxPrice,
  onMinPriceChange,
  onMaxPriceChange,
  inStockOnly,
  onInStockChange,
  onReset,
}: FiltersBarProps) {
  return (
    <div className="mb-6 rounded-xl border border-neutral-200 bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-end gap-3">
        <div className="w-full min-w-0 flex-1 sm:max-w-[320px]">
          <SearchInput value={searchTerm} onChange={onSearchChange} />
        </div>
        <div className="w-full min-w-0 sm:w-auto sm:min-w-[180px]">
          <CategorySelect
            value={selectedCategory}
            categories={categories}
            onChange={onCategoryChange}
          />
        </div>
        <div className="w-full min-w-0 sm:w-auto sm:min-w-[200px]">
          <PriceRange
            minPrice={minPrice}
            maxPrice={maxPrice}
            onMinChange={onMinPriceChange}
            onMaxChange={onMaxPriceChange}
          />
        </div>
        <InStockToggle checked={inStockOnly} onChange={onInStockChange} />
        <ResetFiltersButton onClick={onReset} />
      </div>
    </div>
  );
}
