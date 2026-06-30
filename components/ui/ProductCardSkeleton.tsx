import { cn } from "@/lib/utils";

export function ProductCardSkeleton() {
  return (
    <div className="animate-pulse rounded-xl border border-neutral-200 bg-white p-5">
      <div className="mb-3 flex items-center justify-between">
        <div className="h-5 w-24 rounded bg-neutral-200" />
        <div className="h-5 w-20 rounded bg-neutral-200" />
      </div>
      <div className="mb-2 flex justify-center">
        <div className="h-10 w-10 rounded-full bg-neutral-200" />
      </div>
      <div className="mb-1 h-5 w-3/4 rounded bg-neutral-200" />
      <div className="mb-1 h-5 w-1/2 rounded bg-neutral-200" />
      <div className="mb-4 h-4 w-20 rounded bg-neutral-200" />
      <div className="mb-4 h-6 w-24 rounded bg-neutral-200" />
      <div className="h-10 w-full rounded-lg bg-neutral-200" />
    </div>
  );
}

interface ProductCardSkeletonGridProps {
  count?: number;
  className?: string;
}

export function ProductCardSkeletonGrid({
  count = 8,
  className,
}: ProductCardSkeletonGridProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
        className
      )}
    >
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}
