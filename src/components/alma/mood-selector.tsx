import { useState } from "react";
import { cn } from "@/lib/utils";

export type MoodOption = { value: string; label: string; emoji: string };

/** Escala emocional do ALMA — acolhedora, sem julgamento. */
export const defaultMoodOptions: MoodOption[] = [
  { value: "1", label: "Muito difícil", emoji: "😔" },
  { value: "2", label: "Um pouco difícil", emoji: "😕" },
  { value: "3", label: "Neutra", emoji: "😐" },
  { value: "4", label: "Bem", emoji: "🙂" },
  { value: "5", label: "Leve", emoji: "😄" },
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
  "aria-label": ariaLabel = "Como a Senhora chega hoje?",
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
      className={cn("flex flex-col gap-4", className)}
    >
      <div className="flex items-center justify-between gap-1">
        {options.map((option) => {
          const isSelected = selected === option.value;
          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={isSelected}
              aria-label={option.label}
              onClick={() => select(option.value)}
              className={cn(
                "flex size-[58px] items-center justify-center rounded-full text-[26px] leading-none transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
                isSelected
                  ? "scale-110 bg-primary/18 opacity-100"
                  : "scale-100 bg-surface/70 opacity-55 hover:opacity-80",
              )}
            >
              <span aria-hidden="true">{option.emoji}</span>
            </button>
          );
        })}
      </div>
      <p
        className={cn(
          "min-h-5 text-center text-sm transition-opacity duration-500",
          selectedLabel ? "text-foreground opacity-100" : "opacity-0",
        )}
      >
        {selectedLabel ?? "—"}
      </p>
    </div>
  );
}
