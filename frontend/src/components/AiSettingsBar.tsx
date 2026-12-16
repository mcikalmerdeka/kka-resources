"use client";

import { BrainCircuit, Cpu } from "lucide-react";

import { useTranslation, type TranslationKey } from "@/lib/i18n";
import {
  MODEL_LABEL,
  THINKING_EFFORTS,
  useThinkingEffort,
} from "@/lib/preferences";

export function AiSettingsBar() {
  const { effort, setEffort } = useThinkingEffort();
  const { t } = useTranslation();
  const currentDescKey = `effort.${effort}.desc` as TranslationKey;

  return (
    <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-border bg-card/80 p-4 shadow-sm backdrop-blur sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
          <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
          {t("settings.model")}: {MODEL_LABEL}
        </span>
      </div>

      <div className="flex flex-col gap-1.5 sm:items-end">
        <label htmlFor="thinking-effort" className="flex items-center gap-2 text-sm font-medium text-foreground">
          <BrainCircuit className="h-4 w-4 text-primary" aria-hidden="true" />
          {t("settings.effort")}
          <select
            id="thinking-effort"
            value={effort}
            onChange={(event) =>
              setEffort(event.target.value as (typeof THINKING_EFFORTS)[number])
            }
            className="rounded-lg border border-border bg-background px-2.5 py-1.5 text-sm text-foreground shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            {THINKING_EFFORTS.map((value) => (
              <option key={value} value={value}>
                {t(`effort.${value}.label` as TranslationKey)}
              </option>
            ))}
          </select>
        </label>
        <p className="max-w-lg text-xs text-muted-foreground sm:text-right">
          {t(currentDescKey)} {t("settings.effortHint")}
        </p>
      </div>
    </div>
  );
}
