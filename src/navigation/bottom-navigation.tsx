import { Link } from "@tanstack/react-router";
import { House, Sunrise, NotebookPen, User } from "lucide-react";
import type { ComponentType } from "react";

export type NavItem = {
  to: "/" | "/ritual" | "/diario" | "/perfil";
  label: string;
  icon: ComponentType<{ className?: string }>;
};

export const navItems: NavItem[] = [
  { to: "/", label: "Home", icon: House },
  { to: "/ritual", label: "Ritual", icon: Sunrise },
  { to: "/diario", label: "Diário", icon: NotebookPen },
  { to: "/perfil", label: "Perfil", icon: User },
];

export function BottomNavigation() {
  return (
    <nav className="sticky bottom-0 z-10 border-t border-border bg-background/95 backdrop-blur-[2px]">
      <ul className="mx-auto flex w-full items-stretch justify-between px-3 pt-2 pb-3">
        {navItems.map(({ to, label, icon: Icon }) => (
          <li key={to} className="flex-1">
            <Link
              to={to}
              activeOptions={{ exact: to === "/" }}
              className="group flex flex-col items-center gap-1 rounded-xl py-2 text-muted-foreground transition-colors duration-200 data-[status=active]:text-primary"
            >
              <Icon className="size-[22px]" />
              <span className="text-[11px] font-medium tracking-[0.01em]">{label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
