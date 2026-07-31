import { useState } from "react";
import { cn } from "@/lib/utils";

export type MoodOption = { value: string; label: string };

/** Escala neutra de estados — pode ser substituída via prop `options`. */
export const defaultMoodOptions: MoodOption[] = [
  { value: "1", label: "Muito baixo" },
  { value: "2", label: "Baixo" },
  { value: "3", label: "Neutro" },
  { value: "4", label: "Bom" },
  { value: "5", label: "Muito bom" },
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
  "aria-label": ariaLabel = "Seletor de estado",
}: MoodSelectorProps) {
  const [internal, setInternal] = useState<string | undefined>(defaultValue);
  const selected = value ?? internal;

  const select = (next: string) => {
    if (value === undefined) setInternal(next);
    onChange?.(next);
  };

  return (
    <div role="radiogroup" aria-label={ariaLabel} className={cn("flex flex-col gap-3", className)}>
      <div className="flex items-center justify-between gap-2">
        {options.map((option, index) => {
          const isSelected = selected === option.value;
          const scale = 0.72 + index * 0.07;
          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={isSelected}
              aria-label={option.label}
              onClick={() => select(option.value)}
              className={cn(
                "flex h-14 flex-1 items-center justify-center rounded-xl border transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
                isSelected
                  ? "border-primary bg-primary/12"
                  : "border-border bg-surface hover:bg-background-secondary",
              )}
            >
              <span
                className={cn(
                  "block rounded-full transition-colors duration-200",
                  isSelected ? "bg-primary" : "bg-muted-foreground/35",
                )}
                style={{ width: `${scale * 22}px`, height: `${scale * 22}px` }}
              />
            </button>
          );
        })}
      </div>
      <p className="min-h-5 text-center text-sm text-muted-foreground">
        {options.find((option) => option.value === selected)?.label ?? ""}
      </p>
    </div>
  );
}
