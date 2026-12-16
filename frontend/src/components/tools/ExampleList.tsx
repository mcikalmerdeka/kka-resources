"use client";

import { Sparkles } from "lucide-react";

import type { ToolExample, ToolValues } from "@/data/tool-configs/types";
import { pick, useTranslation, type Locale } from "@/lib/i18n";

interface ExampleListProps {
  examples: ToolExample[];
  onSelect: (values: ToolValues) => void;
  locale: Locale;
}

export function ExampleList({ examples, onSelect, locale }: ExampleListProps) {
  const { t } = useTranslation();
  if (examples.length === 0) return null;

  return (
    <div className="border-t border-border pt-5">
      <h3 className="mb-3 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
        {t("common.examples")}
      </h3>
      <div className="flex flex-wrap gap-2">
        {examples.map((example, index) => (
          <button
            key={index}
            type="button"
            onClick={() =>
              onSelect(
                locale === "en" && example.valuesEn
                  ? example.valuesEn
                  : example.values
              )
            }
            className="rounded-full border border-border bg-background px-3 py-1.5 text-left text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
          >
            {pick(example.label, locale)}
          </button>
        ))}
      </div>
    </div>
  );
}
