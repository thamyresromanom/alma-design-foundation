import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export type ChipProps = ComponentProps<"button"> & { selected?: boolean };

/** Chip — seleção leve e opcional. Sem peso visual quando inativo. */
export function Chip({ className, selected = false, ...props }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={cn(
        "inline-flex h-9 items-center rounded-full border px-4 text-sm transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
        selected
          ? "border-primary bg-primary/12 text-foreground"
          : "border-border bg-surface text-muted-foreground hover:bg-background-secondary",
        className,
      )}
      {...props}
    />
  );
}
