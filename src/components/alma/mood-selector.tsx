import { useState, type ComponentType, type SVGProps } from "react";
import { cn } from "@/lib/utils";

type IconProps = { className?: string; strokeWidth?: number } & SVGProps<SVGSVGElement>;

/** Base comum dos ícones — traço fino, cantos suaves, sem rostos. */
function Glyph({ className, strokeWidth = 1.3, children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {children}
    </svg>
  );
}

/** Muito difícil — gota descendo. */
function MoodHeavy(props: IconProps) {
  return (
    <Glyph {...props}>
      <path d="M5 9.5c2.6-1.6 5.2-1.6 7.6 0 2.3 1.5 4.4 1.6 6.4.3" />
      <path d="M12 14.2c0 1.6 1.1 2.6 2.4 2.6s2.4-1 2.4-2.6c0-1.3-1.2-2.7-2.4-4.1-1.2 1.4-2.4 2.8-2.4 4.1Z" />
    </Glyph>
  );
}

/** Um pouco difícil — ondulação lenta. */
function MoodLow(props: IconProps) {
  return (
    <Glyph {...props}>
      <path d="M4 10.5c2-2 4-2 6 0s4 2 6 0 3-1.6 4-.6" />
      <path d="M4 15.5c2-2 4-2 6 0s4 2 6 0 3-1.6 4-.6" />
    </Glyph>
  );
}

/** Neutra — horizonte calmo. */
function MoodNeutral(props: IconProps) {
  return (
    <Glyph {...props}>
      <path d="M4 12.5h16" />
      <path d="M7.5 17h9" opacity="0.45" />
    </Glyph>
  );
}

/** Bem — sol nascendo. */
function MoodBright(props: IconProps) {
  return (
    <Glyph {...props}>
      <path d="M4 17h16" />
      <path d="M8 17a4 4 0 0 1 8 0" />
      <path d="M12 5.5v2M5.9 8.4l1.4 1.4M18.1 8.4l-1.4 1.4" />
    </Glyph>
  );
}

/** Leve — folha ao vento. */
function MoodLight(props: IconProps) {
  return (
    <Glyph {...props}>
      <path d="M18.5 5.5c1 6.4-2.2 11-7.4 11.3-2.6.2-4.6-1.3-4.8-3.6-.3-3.4 3.6-5 12.2-7.7Z" />
      <path d="M5 19c2.3-2.4 4.7-4.4 7.6-6.2" />
    </Glyph>
  );
}

export type MoodOption = {
  value: string;
  label: string;
  icon: ComponentType<{ className?: string; strokeWidth?: number }>;
};

/** Escala emocional do ALMA — ícones autorais, sem julgamento. */
export const defaultMoodOptions: MoodOption[] = [
  { value: "1", label: "Muito difícil", icon: MoodHeavy },
  { value: "2", label: "Difícil", icon: MoodLow },
  { value: "3", label: "Neutra", icon: MoodNeutral },
  { value: "4", label: "Bem", icon: MoodBright },
  { value: "5", label: "Leve", icon: MoodLight },
];

export type MoodSelectorProps = {
  options?: MoodOption[] | undefined;
  value?: string | undefined;
  defaultValue?: string | undefined;
  onChange?: ((value: string) => void) | undefined;
  className?: string | undefined;
  "aria-label"?: string | undefined;
};

export function MoodSelector({
  options = defaultMoodOptions,
  value,
  defaultValue,
  onChange,
  className,
  "aria-label": ariaLabel = "Como a Senhora está hoje?",
}: MoodSelectorProps) {
  const [internal, setInternal] = useState<string | undefined>(defaultValue);
  const selected = value ?? internal;

  const select = (next: string) => {
    if (value === undefined) setInternal(next);
    onChange?.(next);
  };

  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className={cn("flex items-start justify-center gap-1.5", className)}
    >
      {options.map((option) => {
        const isSelected = selected === option.value;
        const Icon = option.icon;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={isSelected}
            aria-label={option.label}
            onClick={() => select(option.value)}
            className="group flex w-[62px] flex-col items-center gap-1.5 rounded-xl py-1 outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
          >
            <span
              className={cn(
                "flex size-[50px] items-center justify-center rounded-full border transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]",
                isSelected
                  ? "scale-[1.06] border-primary/25 bg-primary/12 text-primary shadow-soft"
                  : "scale-100 border-transparent bg-surface/70 text-muted-foreground/60 group-hover:text-muted-foreground",
              )}
            >
              <Icon
                className={cn("transition-all duration-500", isSelected ? "size-6" : "size-[22px]")}
                strokeWidth={isSelected ? 1.5 : 1.25}
              />
            </span>
            <span
              className={cn(
                "text-[11px] leading-tight tracking-[-0.01em] transition-colors duration-500",
                isSelected ? "text-muted-foreground" : "text-muted-foreground/50",
              )}
            >
              {option.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
