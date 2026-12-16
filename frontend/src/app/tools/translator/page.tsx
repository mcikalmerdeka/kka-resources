"use client";

import { useState } from "react";
import { ArrowRightLeft, Languages as LanguagesIcon, Loader2, Send } from "lucide-react";

import { PageWrapper } from "@/components/PageWrapper";
import { ExampleList } from "@/components/tools/ExampleList";
import { OutputPanel } from "@/components/tools/OutputPanel";
import { ToolHowItWorks } from "@/components/tools/ToolHowItWorks";
import { ToolWorkspace } from "@/components/tools/ToolWorkspace";
import type { ToolExample } from "@/data/tool-configs/types";
import { getToolBySlug } from "@/data/tools";
import { chatService, getChatErrorMessage } from "@/lib/api";
import { pick, useTranslation } from "@/lib/i18n";
import { useThinkingEffort } from "@/lib/preferences";

const LANGUAGES = [
  "Bahasa Indonesia",
  "English",
  "Mandarin",
  "Arabic",
  "Spanish",
  "French",
  "Japanese",
  "Korean",
];

export default function TranslatorPage() {
  const { locale, t } = useTranslation();
  const { effort } = useThinkingEffort();
  const tool = getToolBySlug("translator");
  const [text, setText] = useState("");
  const [sourceLang, setSourceLang] = useState("English");
  const [targetLang, setTargetLang] = useState("Bahasa Indonesia");
  const [culturalNotes, setCulturalNotes] = useState(false);
  const [translation, setTranslation] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const examples: ToolExample[] = [
    {
      label: { id: "Sapaan pagi (Inggris → Indonesia)", en: "Morning greeting (English → Indonesian)" },
      values: {
        text: "Good morning! How are you today?",
        sourceLang: "English",
        targetLang: "Bahasa Indonesia",
        culturalNotes: false,
      },
    },
    {
      label: { id: "Sapaan pagi (Indonesia → Inggris)", en: "Morning greeting (Indonesian → English)" },
      values: {
        text: "Selamat pagi, apa kabar?",
        sourceLang: "Bahasa Indonesia",
        targetLang: "English",
        culturalNotes: true,
      },
    },
  ];

  const swapLanguages = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
  };

  const runTranslate = async () => {
    if (!text.trim() || isLoading) {
      if (!text.trim()) setError(t("common.required"));
      return;
    }
    setIsLoading(true);
    setError(null);
    setTranslation("");

    const notesInstruction = culturalNotes
      ? `After the translation, add brief cultural notes in ${
          locale === "id" ? "Bahasa Indonesia" : "English"
        }.`
      : "Do not add cultural notes; give only the translation.";
    const prompt =
      `Translate the following text from ${sourceLang} to ${targetLang}.\n\n` +
      `"${text.trim()}"\n\n` +
      `${notesInstruction} Keep the meaning and tone natural.`;

    try {
      const response = await chatService.sendMessage(
        {
          prompt,
          reasoning_effort: effort,
          language: locale,
        },
        "",
      );
      setTranslation(response.response);
    } catch (err) {
      setError(getChatErrorMessage(err, locale));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <PageWrapper
      header={{
        title: pick(tool?.title ?? { id: "Penerjemah", en: "Translator" }, locale),
        icon: <LanguagesIcon className="h-6 w-6" />,
        accent: tool?.accent,
      }}
    >
      <ToolWorkspace
        accent={tool?.accent}
        input={
          <form
            noValidate
            onSubmit={(event) => {
              event.preventDefault();
              void runTranslate();
            }}
            className="space-y-5"
          >
            <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-2">
              <div className="space-y-1.5">
                <label htmlFor="translator-from" className="block text-sm font-medium text-foreground">
                  {t("translator.from")}
                </label>
                <select
                  id="translator-from"
                  value={sourceLang}
                  onChange={(event) => setSourceLang(event.target.value)}
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                >
                  {LANGUAGES.map((lang) => (
                    <option key={lang} value={lang}>
                      {lang}
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="button"
                onClick={swapLanguages}
                aria-label={t("translator.swap")}
                title={t("translator.swap")}
                className="mb-0.5 rounded-lg border border-border bg-background p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <ArrowRightLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <div className="space-y-1.5">
                <label htmlFor="translator-to" className="block text-sm font-medium text-foreground">
                  {t("translator.to")}
                </label>
                <select
                  id="translator-to"
                  value={targetLang}
                  onChange={(event) => setTargetLang(event.target.value)}
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                >
                  {LANGUAGES.map((lang) => (
                    <option key={lang} value={lang}>
                      {lang}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="translator-text" className="block text-sm font-medium text-foreground">
                {t("translator.from")} — {sourceLang}
              </label>
              <textarea
                id="translator-text"
                value={text}
                onChange={(event) => setText(event.target.value)}
                placeholder={t("translator.inputPlaceholder")}
                rows={8}
                className="w-full resize-y rounded-xl border border-border bg-background p-3 text-sm text-foreground shadow-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <label className="flex cursor-pointer items-center gap-2.5 text-sm text-foreground">
              <input
                type="checkbox"
                checked={culturalNotes}
                onChange={(event) => setCulturalNotes(event.target.checked)}
                className="h-4 w-4 rounded border-border accent-[var(--tool-accent,var(--primary))]"
              />
              {t("translator.culturalNotes")}
            </label>

            <button
              type="submit"
              disabled={isLoading || !text.trim()}
              className="flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              style={{ backgroundColor: tool?.accent ?? "#db2777" }}
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Send className="h-4 w-4" aria-hidden="true" />
              )}
              {isLoading ? t("translator.loading") : t("translator.submit")}
            </button>

            <ExampleList
              examples={examples}
              locale={locale}
              onSelect={(values) => {
                setText(String(values.text ?? ""));
                setSourceLang(String(values.sourceLang ?? "English"));
                setTargetLang(String(values.targetLang ?? "Bahasa Indonesia"));
                setCulturalNotes(Boolean(values.culturalNotes));
              }}
            />
          </form>
        }
        output={
          <OutputPanel
            title={t("translator.outputTitle")}
            content={translation}
            isLoading={isLoading}
            loadingText={t("translator.loading")}
            error={error}
            onRetry={() => void runTranslate()}
            emptyText={t("translator.empty")}
            icon={<LanguagesIcon className="h-10 w-10" />}
          />
        }
      />
      {tool ? <ToolHowItWorks howItWorks={tool.howItWorks} /> : null}
    </PageWrapper>
  );
}
