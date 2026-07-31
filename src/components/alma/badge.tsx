import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium tracking-[-0.005em]",
  {
    variants: {
      tone: {
        neutral: "bg-background-secondary text-muted-foreground",
        primary: "bg-primary/12 text-foreground",
        support: "bg-support/45 text-foreground",
        highlight: "bg-highlight/40 text-foreground",
        success: "bg-success/25 text-foreground",
        warning: "bg-warning/25 text-foreground",
        error: "bg-error/22 text-foreground",
      },
    },
    defaultVariants: { tone: "neutral" },
  },
);

export type BadgeProps = ComponentProps<"span"> & VariantProps<typeof badgeVariants>;

export function Badge({ className, tone, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ tone }), className)} {...props} />;
}

export { badgeVariants };
