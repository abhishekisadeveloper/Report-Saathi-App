import { cn } from "@/lib/utils";

export function SkeletonCard({
  className,
  children,
}) {
  return (
    <div
      className={cn(
        "bg-surface-container-low border border-outline-variant rounded-md p-lg",
        className
      )}
    >
      {children}
    </div>
  );
}