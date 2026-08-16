import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

const cardVariants = cva(
  [
    "flex flex-col text-card-foreground transition-default",
    "rounded-xl border",
  ],
  {
    variants: {
      variant: {
        default: "bg-card border-border shadow-sm",
        elevated: "bg-surface-elevated border-border-subtle shadow-md",
        outline: "bg-transparent border-border shadow-none",
        ghost: "border-transparent bg-transparent shadow-none",
        gradient:
          "border-gradient bg-card shadow-glow hover:shadow-glow-lg",
        muted: "bg-muted border-transparent shadow-none",
      },
      padding: {
        none: "p-0",
        sm: "gap-4 p-4",
        default: "gap-6 p-6",
        lg: "gap-8 p-8",
      },
    },
    defaultVariants: {
      variant: "default",
      padding: "default",
    },
  },
);

type CardProps = ComponentProps<"div"> & VariantProps<typeof cardVariants>;

export function Card({ className, variant, padding, ...props }: CardProps) {
  return (
    <div
      data-slot="card"
      className={cn(cardVariants({ variant, padding, className }))}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "grid auto-rows-min grid-rows-[auto_auto] items-start gap-2",
        className,
      )}
      {...props}
    />
  );
}

export function CardTitle({ className, ...props }: ComponentProps<"h3">) {
  return (
    <h3
      data-slot="card-title"
      className={cn("text-h4 leading-none font-semibold tracking-tight", className)}
      {...props}
    />
  );
}

export function CardDescription({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      data-slot="card-description"
      className={cn("text-body-sm text-muted-foreground", className)}
      {...props}
    />
  );
}

export function CardContent({ className, ...props }: ComponentProps<"div">) {
  return (
    <div data-slot="card-content" className={cn("", className)} {...props} />
  );
}

export function CardFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn("flex items-center gap-4", className)}
      {...props}
    />
  );
}

export { cardVariants };
