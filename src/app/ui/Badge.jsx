import { cn } from "@/lib/utils";

export function Badge({ variant = "neutral", className, children }) {
  const baseStyles = "inline-block px-sm py-0.5 rounded text-[10px] font-bold uppercase border";
  
  const variants = {
    success: "bg-status-success/10 text-status-success border-status-success/20",
    warning: "bg-status-warning/10 text-status-warning border-status-warning/20",
    critical: "bg-status-critical/10 text-status-critical border-status-critical/20",
    neutral: "bg-canvas-overlay text-text-muted-gray border-border-subtle",
  };

  return (
    <span className={cn(baseStyles, variants[variant], className)}>
      {children}
    </span>
  );
}
