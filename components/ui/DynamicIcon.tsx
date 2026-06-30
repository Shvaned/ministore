import {
  Pill,
  Syringe,
  ScanLine,
  Package,
  PackageOpen,
  Wrench,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Pill,
  Syringe,
  ScanLine,
  Package,
  PackageOpen,
  Wrench,
};

interface DynamicIconProps {
  name: string;
  className?: string;
  size?: number;
}

export function DynamicIcon({ name, className, size = 20 }: DynamicIconProps) {
  const Icon = iconMap[name];
  if (!Icon) return null;
  return <Icon className={className} size={size} />;
}
