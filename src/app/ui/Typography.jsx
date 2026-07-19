import { forwardRef } from "react";
import { cn } from "@/lib/utils";
import { variantClassMap, defaultSize, semanticTags } from "@/lib/typography";

export const Typography = forwardRef(function Typography(
  {
    variant = "body",
    size,
    fontSize,
    as,
    family,
    weight,
    align,
    color,
    uppercase,
    italic,
    truncate,
    gradient,
    className,
    children,
    ...props
  },
  ref
) {
  const Tag = as || semanticTags[variant] || "span";

  const variantClass =
    typeof variantClassMap[variant] === "string"
      ? variantClassMap[variant]
      : variantClassMap[variant]?.[size || defaultSize[variant]];

  return (
    <Tag
      ref={ref}
      className={cn(
        variantClass,
        family && `typo-family-${family}`,
        weight && `typo-weight-${weight}`,
        align && `typo-align-${align}`,
        color && `typo-color-${color}`,
        uppercase && "typo-uppercase",
        italic && "typo-italic",
        truncate && "typo-truncate",
        className,
      )}
      style={{
        ...(fontSize && { fontSize }),
        ...(gradient && {
          background: `var(${gradient})`,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }),
      }}
      {...props}
    >
      {children}
    </Tag>
  );
});
