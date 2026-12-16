"use client";

import { useState } from "react";
import { Loader2, Send } from "lucide-react";

import { ExampleList } from "@/components/tools/ExampleList";
import { Field } from "@/components/tools/Field";
import { OutputPanel } from "@/components/tools/OutputPanel";
import { ToolWorkspace } from "@/components/tools/ToolWorkspace";
import { getToolBySlug } from "@/data/tools";
import type { FieldValue, ToolValues } from "@/data/tool-configs/types";
import { chatService, getChatErrorMessage } from "@/lib/api";
import { pick, useTranslation } from "@/lib/i18n";
import { useThinkingEffort } from "@/lib/preferences";

function initialValues(slug: string): ToolValues {
  const tool = getToolBySlug(slug);
  const values: ToolValues = {};
  for (const field of tool?.prompt?.fields ?? []) {
    if (field.defaultValue !== undefined) values[field.name] = field.defaultValue;
    else if (field.type === "checkbox") values[field.name] = false;
    else if (field.type === "slider") values[field.name] = field.min ?? 0;
    else if (field.type === "select") values[field.name] = field.options?.[0]?.value ?? "";
    else values[field.name] = "";
  }
  return values;
}

export function PromptToolWorkspace({ slug }: { slug: string }) {
  const tool = getToolBySlug(slug);
  const config = tool?.prompt;
  const { locale, t } = useTranslation();
  const { effort } = useThinkingEffort();
  const [values, setValues] = useState<ToolValues>(() => initialValues(slug));
  const [searchEnabled, setSearchEnabled] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  if (!tool || !config) return null;
  const Icon = tool.icon;

  const runPrompt = async (currentValues: ToolValues = values) => {
    if (isLoading) return;
    const missing = config.fields.find(
      (field) =>
        field.required && !String(currentValues[field.name] ?? "").trim()
    );
    if (missing) {
      setError(`${t("common.required")}: ${pick(missing.label, locale)}`);
      return;
    }

    const prompt = config.buildPrompt(currentValues, locale);
    setIsLoading(true);
    setError(null);
    setResult("");

    try {
      const response = await chatService.sendMessage(
        {
          prompt,
          reasoning_effort: effort,
          language: locale,
          use_search: config.useSearchToggle ? searchEnabled : false,
        },
        ""
      );
      setResult(response.response);
    } catch (err) {
      setError(getChatErrorMessage(err, locale));
    } finally {
      setIsLoading(false);
    }
  };

  const setFieldValue = (name: string, value: FieldValue) => {
    setValues((previous) => ({ ...previous, [name]: value }));
  };

  return (
    <ToolWorkspace
      accent={tool.accent}
      input={
        <>
          <form
            noValidate
            onSubmit={(event) => {
              event.preventDefault();
              void runPrompt();
            }}
            className="space-y-5"
          >
            {config.fields.map((field) => (
              <Field
                key={field.name}
                field={field}
                value={values[field.name] ?? ""}
                onChange={(value) => setFieldValue(field.name, value)}
                locale={locale}
              />
            ))}

            {config.useSearchToggle ? (
              <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-border bg-muted/40 p-3 text-sm text-foreground">
                <input
                  type="checkbox"
                  checked={searchEnabled}
                  onChange={(event) => setSearchEnabled(event.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-border accent-[var(--tool-accent,var(--primary))]"
                />
                <span>
                  <span className="block font-medium">{t("chat.searchToggle")}</span>
                  <span className="block text-xs text-muted-foreground">
                    {t("chat.searchHint")}
                  </span>
                </span>
              </label>
            ) : null}

            <button
              type="submit"
              disabled={isLoading}
              className="flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              style={{ backgroundColor: tool.accent }}
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Send className="h-4 w-4" aria-hidden="true" />
              )}
              {isLoading
                ? pick(
                    config.loadingLabel ?? {
                      id: "Memproses...",
                      en: "Processing...",
                    },
                    locale
                  )
                : pick(config.submitLabel, locale)}
            </button>
          </form>

          <details className="rounded-xl border border-border bg-muted/30 p-3 text-sm">
            <summary className="cursor-pointer font-medium text-foreground">
              {t("common.previewPrompt")}
            </summary>
            <pre className="mt-2 whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-muted-foreground">
              {config.buildPrompt(values, locale)}
            </pre>
          </details>

          <ExampleList
            examples={config.examples}
            locale={locale}
            onSelect={(exampleValues) =>
              setValues({
                ...initialValues(slug),
                ...exampleValues,
              })
            }
          />
        </>
      }
      output={
        <OutputPanel
          title={pick(config.outputTitle, locale)}
          content={result}
          isLoading={isLoading}
          loadingText={pick(
            config.loadingLabel ?? {
              id: "Memproses...",
              en: "Processing...",
            },
            locale
          )}
          error={error}
          onRetry={() => void runPrompt()}
          icon={<Icon className="h-10 w-10" />}
        />
      }
    />
  );
}
