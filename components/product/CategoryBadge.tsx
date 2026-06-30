import { CATEGORY_COLORS } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface CategoryBadgeProps {
  category: string;
  className?: string;
}

export function CategoryBadge({ category, className }: CategoryBadgeProps) {
  const colorClasses = CATEGORY_COLORS[category] ?? "bg-neutral-50 text-neutral-500 border-neutral-200";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide",
        colorClasses,
        className
      )}
    >
      {category}
    </span>
  );
}
