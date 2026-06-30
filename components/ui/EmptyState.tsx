import { Package } from "lucide-react";
import { cn } from "@/lib/utils";

interface EmptyStateProps {
  title?: string;
  description?: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({
  title = "No products available.",
  description = "Please seed the database.",
  icon,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex min-h-[40vh] flex-col items-center justify-center gap-3 text-center",
        className
      )}
    >
      <div className="text-neutral-300">
        {icon ?? <Package size={48} strokeWidth={1.5} />}
      </div>
      <h3 className="text-lg font-semibold text-neutral-600">{title}</h3>
      <p className="text-sm text-neutral-400">{description}</p>
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}
