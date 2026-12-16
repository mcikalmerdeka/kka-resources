"use client";

import { useState } from "react";
import { ArrowLeft, Play } from "lucide-react";

import { ChatInterface } from "@/components/ChatInterface";
import { Field } from "@/components/tools/Field";
import { getToolBySlug } from "@/data/tools";
import type { ToolValues } from "@/data/tool-configs/types";
import { pick, useTranslation } from "@/lib/i18n";

function initialValues(slug: string): ToolValues {
  const tool = getToolBySlug(slug);
  const values: ToolValues = {};
  for (const field of tool?.chat?.setupFields ?? []) {
    if (field.defaultValue !== undefined) values[field.name] = field.defaultValue;
    else if (field.type === "select") values[field.name] = field.options?.[0]?.value ?? "";
    else values[field.name] = "";
  }
  return values;
}

export function ChatToolWorkspace({ slug }: { slug: string }) {
  const tool = getToolBySlug(slug);
  const config = tool?.chat;
  const { locale, t } = useTranslation();
  const [setupValues, setSetupValues] = useState<ToolValues>(() =>
    initialValues(slug)
  );
  const [activeValues, setActiveValues] = useState<ToolValues | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!tool || !config) return null;

  if (activeValues) {
    const title = pick(tool.title, locale);
    const description = pick(tool.description, locale);
    return (
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => setActiveValues(null)}
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          {t("chat.changeSetup")}
        </button>
        <ChatInterface
          key={JSON.stringify(activeValues)}
          title={title}
          description={description}
          endpoint=""
          systemMessage={config.buildSystemMessage(activeValues, locale)}
          initialMessage={config.initialMessage(activeValues, locale)}
          suggestions={config.suggestions.map((suggestion) =>
            pick(suggestion, locale)
          )}
          allowSearchToggle={Boolean(config.useSearchToggle)}
          useSearchDefault={false}
        />
      </div>
    );
  }

  const startSession = () => {
    const missing = config.setupFields.find(
      (field) => field.required && !String(setupValues[field.name] ?? "").trim()
    );
    if (missing) {
      setError(`${t("common.required")}: ${pick(missing.label, locale)}`);
      return;
    }
    setError(null);
    setActiveValues({ ...setupValues });
  };

  return (
    <div
      className="mx-auto max-w-2xl rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8"
      style={{ "--tool-accent": tool.accent } as React.CSSProperties}
    >
      <h2 className="mb-1 text-xl font-semibold text-foreground">
        {t("chat.setupTitle")}
      </h2>
      <p className="mb-6 text-sm text-muted-foreground">
        {pick(tool.description, locale)}
      </p>

      <form
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          startSession();
        }}
        className="space-y-5"
      >
        {config.setupFields.map((field) => (
          <Field
            key={field.name}
            field={field}
            value={setupValues[field.name] ?? ""}
            onChange={(value) =>
              setSetupValues((previous) => ({
                ...previous,
                [field.name]: value,
              }))
            }
            locale={locale}
          />
        ))}

        {error ? (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        ) : null}

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:opacity-90"
          style={{ backgroundColor: tool.accent }}
        >
          <Play className="h-4 w-4" aria-hidden="true" />
          {t("chat.startButton")}
        </button>
      </form>
    </div>
  );
}
