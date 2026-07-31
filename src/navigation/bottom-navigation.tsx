import { Link } from "@tanstack/react-router";
import { Sun, Sparkles, BookOpen, Heart } from "lucide-react";
import type { ComponentType } from "react";

export type NavItem = {
  to: "/" | "/ritual" | "/diario" | "/perfil";
  label: string;
  icon: ComponentType<{ className?: string; strokeWidth?: number }>;
};

export const navItems: NavItem[] = [
  { to: "/", label: "Hoje", icon: Sun },
  { to: "/ritual", label: "Ritual", icon: Sparkles },
  { to: "/diario", label: "Diário", icon: BookOpen },
  { to: "/perfil", label: "Minha ALMA", icon: Heart },
];

export function BottomNavigation() {
  return (
    <nav className="sticky bottom-0 z-10 bg-background/80 backdrop-blur-xl">
      <ul className="mx-auto flex w-full items-stretch justify-between px-4 pt-1.5 pb-2">
        {navItems.map(({ to, label, icon: Icon }) => (
          <li key={to} className="flex-1">
            <Link
              to={to}
              activeOptions={{ exact: to === "/" }}
              className="flex flex-col items-center gap-1 rounded-xl py-2 text-muted-foreground/70 transition-colors duration-300 data-[status=active]:text-primary"
            >
              <Icon className="size-[21px]" strokeWidth={1.5} />
              <span className="text-[10px] font-normal tracking-[0.02em]">{label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
