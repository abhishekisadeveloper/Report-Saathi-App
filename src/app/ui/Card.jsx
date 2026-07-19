import { cn } from "@/lib/utils";

export function Card({ variant = "base", className, children, ...props }) {
  const bgClass = variant === "overlay" ? "bg-canvas-overlay" : "bg-canvas-card";
  return (
    <div className={cn(bgClass, "border border-border-subtle rounded-md shadow-sm", className)} {...props}>
      {children}
    </div>
  );
}

export function CardHeader({ className, children, ...props }) {
  return (
    <div className={cn("flex flex-col gap-xs mb-md", className)} {...props}>
      {children}
    </div>
  );
}

export function CardContent({ className, children, ...props }) {
  return (
    <div className={cn("leading-relaxed", className)} {...props}>
      {children}
    </div>
  );
}

export function CardFooter({ className, children, ...props }) {
  return (
    <div className={cn("flex gap-md mt-lg pt-md border-t border-border-subtle/50", className)} {...props}>
      {children}
    </div>
  );
}
