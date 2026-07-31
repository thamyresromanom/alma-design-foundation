import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function SectionTitle({ className, ...props }: ComponentProps<"h2">) {
  return (
    <h2
      className={cn(
        "text-[1.0625rem] font-medium tracking-[-0.015em] text-foreground",
        className,
      )}
      {...props}
    />
  );
}

export function ScreenTitle({ className, ...props }: ComponentProps<"h1">) {
  return (
    <h1
      className={cn("text-2xl font-medium tracking-[-0.02em] text-foreground", className)}
      {...props}
    />
  );
}

export type BodyTextProps = ComponentProps<"p"> & {
  tone?: "primary" | "secondary";
  size?: "sm" | "md";
};

export function BodyText({
  className,
  tone = "secondary",
  size = "md",
  ...props
}: BodyTextProps) {
  return (
    <p
      className={cn(
        "leading-relaxed",
        size === "md" ? "text-[0.9375rem]" : "text-sm",
        tone === "primary" ? "text-foreground" : "text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

/** Frase inspiracional — único lugar onde a Cormorant Garamond é usada. */
export function QuoteText({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      className={cn(
        "font-serif text-xl leading-snug font-light text-foreground italic",
        className,
      )}
      {...props}
    />
  );
}

export function Label({ className, ...props }: ComponentProps<"label">) {
  return (
    <label
      className={cn("text-sm font-medium text-muted-foreground", className)}
      {...props}
    />
  );
}
