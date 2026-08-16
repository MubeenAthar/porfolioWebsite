import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithoutRef, ElementType } from "react";

import { cn } from "@/lib/utils";

const containerVariants = cva("mx-auto w-full", {
  variants: {
    size: {
      narrow: "max-w-[var(--container-narrow)]",
      default: "max-w-[var(--container-default)]",
      wide: "max-w-[var(--container-wide)]",
      full: "max-w-[var(--container-full)]",
      sm: "max-w-[var(--container-sm)]",
      md: "max-w-[var(--container-md)]",
      lg: "max-w-[var(--container-lg)]",
      xl: "max-w-[var(--container-xl)]",
      "2xl": "max-w-[var(--container-2xl)]",
    },
    padding: {
      default: "px-4 sm:px-6 lg:px-8",
      none: "px-0",
      sm: "px-4",
      lg: "px-6 sm:px-8 lg:px-12",
    },
  },
  defaultVariants: {
    size: "default",
    padding: "default",
  },
});

type ContainerProps<T extends ElementType = "div"> = {
  as?: T;
} & VariantProps<typeof containerVariants> &
  ComponentPropsWithoutRef<T>;

export function Container<T extends ElementType = "div">({
  as,
  size,
  padding,
  className,
  ...props
}: ContainerProps<T>) {
  const Component = as ?? "div";

  return (
    <Component
      className={cn(containerVariants({ size, padding, className }))}
      {...props}
    />
  );
}

export { containerVariants };
