interface InStockToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function InStockToggle({ checked, onChange }: InStockToggleProps) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="h-4 w-4 rounded border-neutral-300 text-neutral-900 focus:ring-2 focus:ring-neutral-200"
      />
      In Stock Only
    </label>
  );
}
