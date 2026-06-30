import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface ResetFiltersButtonProps {
  onClick: () => void;
}

export function ResetFiltersButton({ onClick }: ResetFiltersButtonProps) {
  return (
    <Button variant="outline" size="md" onClick={onClick} className="gap-2">
      <RotateCcw size={14} />
      Reset
    </Button>
  );
}
