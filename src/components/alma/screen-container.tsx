import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * ScreenContainer — envelope padrão de toda tela do ALMA.
 * Garante largura mobile, respiro lateral e espaço para a navegação inferior.
 */
export type ScreenContainerProps = ComponentProps<"main"> & {
  topBar?: ReactNode | undefined;
  bottomBar?: ReactNode | undefined;
};

export function ScreenContainer({
  className,
  children,
  topBar,
  bottomBar,
  ...props
}: ScreenContainerProps) {
  return (
    <div className="min-h-dvh bg-background">
      <div className="relative mx-auto flex min-h-dvh w-full max-w-[430px] flex-col bg-background">
        {topBar}
        <main
          className={cn(
            "flex-1 px-base pt-base pb-[calc(var(--space-base)*4)]",
            className,
          )}
          {...props}
        >
          {children}
        </main>
        {bottomBar}
      </div>
    </div>
  );
}

export function Section({ className, ...props }: ComponentProps<"section">) {
  return <section className={cn("mb-12 flex flex-col gap-4", className)} {...props} />;
}
