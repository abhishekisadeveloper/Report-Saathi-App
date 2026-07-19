import { forwardRef } from "react";
import { cn } from "@/lib/utils";

export const Button = forwardRef(function Button(
  { variant = "primary", size = "md", icon, className, children, ...props },
  ref
) {
  const baseStyles = "font-label-md text-label-md rounded-lg font-bold transition-all flex items-center justify-center gap-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-primary text-on-primary hover:opacity-90 transition-opacity",
    secondary: "bg-transparent border border-outline-variant text-primary hover:bg-surface-container-high transition-colors",
    ghost: "bg-transparent text-on-surface-variant hover:text-primary transition-colors",
  };

  const sizes = {
    sm: "px-md py-sm", // Nav sign-in button padding
    md: "py-md px-lg", // Standard button padding
    lg: "py-md w-full", // Stretch layout button padding
  };

  return (
    <button
      ref={ref}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {icon && (
        <span className="material-symbols-outlined text-[18px]">{icon}</span>
      )}
      {children}
    </button>
  );
});
