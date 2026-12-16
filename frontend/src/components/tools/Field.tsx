"use client";

import { useId } from "react";

import type {
  FieldValue,
  ToolField,
} from "@/data/tool-configs/types";
import { pick, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

interface FieldProps {
  field: ToolField;
  value: FieldValue;
  onChange: (value: FieldValue) => void;
  locale: Locale;
}

const inputClass =
  "w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground shadow-sm transition-colors placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

export function Field({ field, value, onChange, locale }: FieldProps) {
  const generatedId = useId();
  const id = `${generatedId}-${field.name}`;
  const label = pick(field.label, locale);
  const placeholder = field.placeholder ? pick(field.placeholder, locale) : undefined;

  if (field.type === "checkbox") {
    return (
      <label
        htmlFor={id}
        className="flex cursor-pointer items-center gap-2.5 text-sm text-foreground"
      >
        <input
          id={id}
          type="checkbox"
          checked={Boolean(value)}
          onChange={(event) => onChange(event.target.checked)}
          className="h-4 w-4 rounded border-border accent-[var(--tool-accent,var(--primary))]"
        />
        <span>{label}</span>
      </label>
    );
  }

  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className="block text-sm font-medium text-foreground"
      >
        {label}
        {field.required ? <span className="ml-0.5 text-destructive">*</span> : null}
      </label>

      {field.type === "textarea" ? (
        <textarea
          id={id}
          value={String(value ?? "")}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          required={field.required}
          rows={5}
          className={cn(inputClass, "min-h-28 resize-y")}
        />
      ) : null}

      {field.type === "text" ? (
        <input
          id={id}
          type="text"
          value={String(value ?? "")}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          required={field.required}
          className={inputClass}
        />
      ) : null}

      {field.type === "select" ? (
        <select
          id={id}
          value={String(value ?? "")}
          onChange={(event) => onChange(event.target.value)}
          className={inputClass}
        >
          {(field.options ?? []).map((option) => (
            <option key={option.value} value={option.value}>
              {pick(option.label, locale)}
            </option>
          ))}
        </select>
      ) : null}

      {field.type === "slider" ? (
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <input
              id={id}
              type="range"
              min={field.min ?? 0}
              max={field.max ?? 10}
              step={field.step ?? 1}
              value={Number(value ?? field.min ?? 0)}
              onChange={(event) => onChange(Number(event.target.value))}
              className="h-2 w-full cursor-pointer accent-[var(--tool-accent,var(--primary))]"
            />
            <span className="min-w-8 rounded-md bg-muted px-2 py-0.5 text-center text-sm font-semibold text-foreground">
              {Number(value ?? field.min ?? 0)}
            </span>
          </div>
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{field.min ?? 0}</span>
            <span>{field.max ?? 10}</span>
          </div>
        </div>
      ) : null}
    </div>
  );
}
