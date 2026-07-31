import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export type CardProps = ComponentProps<"div"> & {
  /** `plain` = superfície calma; `outlined` = apenas contorno. */
  variant?: "plain" | "outlined";
};

export function Card({ className, variant = "plain", ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-card p-base",
        variant === "plain" && "bg-surface shadow-soft",
        variant === "outlined" && "border border-border bg-background",
        className,
      )}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("mb-4 flex flex-col gap-1", className)} {...props} />;
}

export function CardTitle({ className, ...props }: ComponentProps<"h3">) {
  return (
    <h3
      className={cn("text-base font-medium tracking-[-0.01em] text-foreground", className)}
      {...props}
    />
  );
}

export function CardContent({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("text-sm text-muted-foreground", className)} {...props} />;
}
