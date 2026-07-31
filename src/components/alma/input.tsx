import type { ComponentProps, ReactNode } from "react";
import { useId } from "react";
import { cn } from "@/lib/utils";
import { BodyText, Label } from "./typography";

export type InputProps = ComponentProps<"input"> & {
  label?: string;
  hint?: string;
  invalid?: boolean;
  leading?: ReactNode;
};

export function Input({
  className,
  label,
  hint,
  invalid,
  leading,
  id,
  ...props
}: InputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;

  return (
    <div className="flex flex-col gap-2">
      {label ? <Label htmlFor={inputId}>{label}</Label> : null}
      <div
        className={cn(
          "flex items-center gap-3 rounded-xl border bg-surface px-4 transition-colors duration-200 focus-within:border-primary",
          invalid ? "border-error" : "border-border",
        )}
      >
        {leading ? <span className="text-muted-foreground">{leading}</span> : null}
        <input
          id={inputId}
          className={cn(
            "h-12 w-full bg-transparent text-[0.9375rem] text-foreground outline-none placeholder:text-muted-foreground/70",
            className,
          )}
          {...props}
        />
      </div>
      {hint ? (
        <BodyText size="sm" className={cn(invalid && "text-error")}>
          {hint}
        </BodyText>
      ) : null}
    </div>
  );
}

export type TextAreaProps = ComponentProps<"textarea"> & { label?: string };

export function TextArea({ className, label, id, ...props }: TextAreaProps) {
  const autoId = useId();
  const areaId = id ?? autoId;
  return (
    <div className="flex flex-col gap-2">
      {label ? <Label htmlFor={areaId}>{label}</Label> : null}
      <textarea
        id={areaId}
        className={cn(
          "min-h-32 w-full resize-none rounded-xl border border-border bg-surface p-4 text-[0.9375rem] leading-relaxed text-foreground outline-none transition-colors duration-200 placeholder:text-muted-foreground/70 focus:border-primary",
          className,
        )}
        {...props}
      />
    </div>
  );
}
