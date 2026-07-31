import type { ReactNode } from "react";
import { ScreenContainer } from "@/components/alma/screen-container";
import { TopAppBar } from "@/components/alma/top-app-bar";
import { BottomNavigation } from "./bottom-navigation";

export type AppScreenProps = {
  title?: string | undefined;
  subtitle?: string | undefined;
  trailing?: ReactNode | undefined;
  children?: ReactNode | undefined;
  className?: string | undefined;
};

/**
 * AppScreen — arquitetura padrão das telas com navegação inferior.
 * Toda nova tela deve ser construída dentro deste envelope.
 */
export function AppScreen({
  title,
  subtitle,
  trailing,
  children,
  className,
}: AppScreenProps) {
  return (
    <ScreenContainer
      className={className}
      topBar={<TopAppBar title={title} subtitle={subtitle} trailing={trailing} />}
      bottomBar={<BottomNavigation />}
    >
      {children}
    </ScreenContainer>
  );
}
