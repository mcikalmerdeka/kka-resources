"use client";

import type { ReactNode } from "react";
import { AlertCircle, Loader2, RotateCcw } from "lucide-react";

import { useTranslation } from "@/lib/i18n";
import MarkdownRenderer from "@/components/MarkdownRenderer";

interface OutputPanelProps {
  title?: string;
  content?: string;
  isLoading?: boolean;
  loadingText?: string;
  error?: string | null;
  onRetry?: () => void;
  emptyText?: string;
  icon?: ReactNode;
  minHeightClass?: string;
}

export function OutputPanel({
  title,
  content,
  isLoading = false,
  loadingText,
  error,
  onRetry,
  emptyText,
  icon,
  minHeightClass = "min-h-[320px]",
}: OutputPanelProps) {
  const { t } = useTranslation();

  return (
    <div className="flex h-full flex-col">
      {title ? (
        <h2 className="mb-4 text-lg font-semibold text-foreground">{title}</h2>
      ) : null}

      {error ? (
        <div
          role="alert"
          className="mb-4 flex flex-col gap-3 rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive sm:flex-row sm:items-center sm:justify-between"
        >
          <span className="flex items-start gap-2">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </span>
          {onRetry ? (
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-destructive/30 bg-background px-3 py-1.5 font-medium text-destructive transition-colors hover:bg-destructive/10"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              {t("common.retry")}
            </button>
          ) : null}
        </div>
      ) : null}

      {isLoading ? (
        <div
          className={`flex ${minHeightClass} flex-col items-center justify-center gap-3 text-muted-foreground`}
          role="status"
          aria-live="polite"
        >
          <Loader2 className="h-6 w-6 animate-spin text-primary" aria-hidden="true" />
          <span className="text-sm font-medium">
            {loadingText ?? t("common.thinking")}
          </span>
        </div>
      ) : content ? (
        <MarkdownRenderer content={content} />
      ) : (
        <div
          className={`flex ${minHeightClass} flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-border p-6 text-center text-muted-foreground`}
        >
          {icon ? (
            <div className="opacity-40" aria-hidden="true">
              {icon}
            </div>
          ) : null}
          <p className="max-w-sm text-sm">
            {emptyText ?? t("common.emptyOutput")}
          </p>
        </div>
      )}
    </div>
  );
}
