import { useState, type ComponentType } from "react";
import { CloudRain, Cloud, Minus, Sun, Feather } from "lucide-react";
import { cn } from "@/lib/utils";

export type MoodOption = {
  value: string;
  label: string;
  icon: ComponentType<{ className?: string; strokeWidth?: number }>;
};

/** Escala emocional do ALMA — ícones minimalistas, sem julgamento. */
export const defaultMoodOptions: MoodOption[] = [
  { value: "1", label: "Muito difícil", icon: CloudRain },
  { value: "2", label: "Um pouco difícil", icon: Cloud },
  { value: "3", label: "Neutra", icon: Minus },
  { value: "4", label: "Bem", icon: Sun },
  { value: "5", label: "Leve", icon: Feather },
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

  const selectedLabel = options.find((option) => option.value === selected)?.label;

  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className={cn("flex flex-col gap-5", className)}
    >
      <div className="flex items-center justify-between gap-1">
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
              className={cn(
                "flex size-[58px] items-center justify-center rounded-full border transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
                isSelected
                  ? "scale-[1.08] border-primary/30 bg-primary/12 text-primary shadow-soft"
                  : "scale-100 border-transparent bg-surface/70 text-muted-foreground/60 hover:text-muted-foreground",
              )}
            >
              <Icon
                className={cn(
                  "transition-all duration-500",
                  isSelected ? "size-[23px]" : "size-[21px]",
                )}
                strokeWidth={isSelected ? 1.6 : 1.3}
              />
            </button>
          );
        })}
      </div>
      <p
        className={cn(
          "min-h-5 text-center text-sm transition-opacity duration-500",
          selectedLabel ? "text-muted-foreground opacity-100" : "opacity-0",
        )}
      >
        {selectedLabel ?? "—"}
      </p>
    </div>
  );
}
