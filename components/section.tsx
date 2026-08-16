import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithoutRef, ElementType } from "react";

import { cn } from "@/lib/utils";

const sectionVariants = cva("relative w-full", {
  variants: {
    spacing: {
      none: "",
      sm: "section-spacing-sm",
      md: "section-spacing-md",
      lg: "section-spacing-lg",
      xl: "section-spacing-xl",
    },
    surface: {
      default: "bg-background",
      muted: "bg-muted/50",
      elevated: "bg-surface",
      gradient: "bg-gradient-surface",
    },
  },
  defaultVariants: {
    spacing: "lg",
    surface: "default",
  },
});

type SectionProps<T extends ElementType = "section"> = {
  as?: T;
} & VariantProps<typeof sectionVariants> &
  ComponentPropsWithoutRef<T>;

export function Section<T extends ElementType = "section">({
  as,
  spacing,
  surface,
  className,
  ...props
}: SectionProps<T>) {
  const Component = as ?? "section";

  return (
    <Component
      className={cn(sectionVariants({ spacing, surface, className }))}
      {...props}
    />
  );
}

export { sectionVariants };
