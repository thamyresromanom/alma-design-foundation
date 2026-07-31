import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type TopAppBarProps = {
  title?: string | undefined;
  subtitle?: string | undefined;
  leading?: ReactNode | undefined;
  trailing?: ReactNode | undefined;
  className?: string | undefined;
};

export function TopAppBar({
  title,
  subtitle,
  leading,
  trailing,
  className,
}: TopAppBarProps) {
  return (
    <header
      className={cn(
        "sticky top-0 z-10 flex min-h-16 items-center gap-3 bg-background/90 px-base py-4 backdrop-blur-[2px]",
        className,
      )}
    >
      {leading ? <div className="flex items-center">{leading}</div> : null}
      <div className="flex min-w-0 flex-1 flex-col">
        {title ? (
          <span className="truncate text-[1.0625rem] font-medium tracking-[-0.015em] text-foreground">
            {title}
          </span>
        ) : null}
        {subtitle ? (
          <span className="truncate text-sm text-muted-foreground">{subtitle}</span>
        ) : null}
      </div>
      {trailing ? <div className="flex items-center gap-2">{trailing}</div> : null}
    </header>
  );
}
