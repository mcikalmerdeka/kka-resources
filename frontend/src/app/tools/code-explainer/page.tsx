"use client";

import { useState } from "react";
import Editor from "react-simple-code-editor";
import { highlight, languages } from "prismjs";
import "prismjs/components/prism-clike";
import "prismjs/components/prism-javascript";
import "prismjs/components/prism-python";
import "prismjs/components/prism-java";
import "prismjs/components/prism-c";
import "prismjs/components/prism-cpp";
import "prismjs/components/prism-markup";
import "prismjs/components/prism-css";
import "prismjs/themes/prism.css";
import { Code, Loader2, Send } from "lucide-react";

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

const LANGUAGE_LIST = ["Python", "JavaScript", "Java", "C++", "HTML/CSS"] as const;
type CodeLanguage = (typeof LANGUAGE_LIST)[number];

const PRISM_GRAMMAR: Record<CodeLanguage, string> = {
  Python: "python",
  JavaScript: "javascript",
  Java: "java",
  "C++": "cpp",
  "HTML/CSS": "markup",
};

type ExplanationLevel = "Simple" | "Detailed" | "Advanced";
const LEVELS: ExplanationLevel[] = ["Simple", "Detailed", "Advanced"];

const examples: ToolExample[] = [
  {
    label: { id: "Faktorial rekursif (Python)", en: "Recursive factorial (Python)" },
    values: {
      language: "Python",
      level: "Detailed",
      code: "def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)",
    },
  },
  {
    label: { id: "Perulangan (JavaScript)", en: "Looping (JavaScript)" },
    values: {
      language: "JavaScript",
      level: "Simple",
      code: "for (let i = 0; i < 5; i++) {\n  console.log(i);\n}",
    },
  },
  {
    label: { id: "Struktur HTML", en: "HTML structure" },
    values: {
      language: "HTML/CSS",
      level: "Simple",
      code: "<!DOCTYPE html>\n<html>\n  <body>\n    <h1>Hello World</h1>\n    <p>This is a paragraph.</p>\n  </body>\n</html>",
    },
  },
];

export default function CodeExplainerPage() {
  const { locale, t } = useTranslation();
  const { effort } = useThinkingEffort();
  const tool = getToolBySlug("code-explainer");
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState<CodeLanguage>("Python");
  const [level, setLevel] = useState<ExplanationLevel>("Simple");
  const [explanation, setExplanation] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const levelLabel = (value: ExplanationLevel) => {
    if (value === "Simple") return t("codeExplainer.levelSimple");
    if (value === "Detailed") return t("codeExplainer.levelDetailed");
    return t("codeExplainer.levelAdvanced");
  };

  const explainCode = async () => {
    if (!code.trim()) {
      setError(t("codeExplainer.codeRequired"));
      return;
    }
    if (isLoading) return;

    const detailInstruction: Record<ExplanationLevel, string> = {
      Simple: "Explain very simply for a beginner, with short sentences and an everyday analogy.",
      Detailed: "Give a detailed explanation with small examples.",
      Advanced: "Explain the technical concepts, edge cases, and best practices.",
    };
    const responseLanguage = locale === "id" ? "Bahasa Indonesia" : "English";

    const prompt =
      `Explain the following ${language} code:\n\n` +
      "```" +
      language.toLowerCase() +
      `\n${code.trim()}\n` +
      "```\n\n" +
      `${detailInstruction[level]} Use ${responseLanguage}.\n` +
      "Include:\n1. What this code does\n2. How it works step by step\n" +
      "3. Which programming concepts are used\n4. One possible bug or improvement, if any.";

    setIsLoading(true);
    setError(null);
    setExplanation("");
    try {
      const response = await chatService.sendMessage(
        {
          prompt,
          reasoning_effort: effort,
          language: locale,
        },
        "highschool"
      );
      setExplanation(response.response);
    } catch (err) {
      setError(getChatErrorMessage(err, locale));
    } finally {
      setIsLoading(false);
    }
  };

  const highlightCode = (input: string) => {
    const grammarKey = PRISM_GRAMMAR[language] ?? "markup";
    const grammar = languages[grammarKey] ?? languages.javascript;
    return highlight(input, grammar, grammarKey);
  };

  return (
    <PageWrapper
      header={{
        title: pick(tool?.title ?? { id: "Code Explainer", en: "Code Explainer" }, locale),
        icon: <Code className="h-6 w-6" />,
        accent: tool?.accent,
      }}
    >
      <ToolWorkspace
        accent={tool?.accent}
        input={
          <>
            <form
              noValidate
              onSubmit={(event) => {
                event.preventDefault();
                void explainCode();
              }}
              className="space-y-5"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor="code-language" className="block text-sm font-medium text-foreground">
                    {t("codeExplainer.language")}
                  </label>
                  <select
                    id="code-language"
                    value={language}
                    onChange={(event) => setLanguage(event.target.value as CodeLanguage)}
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  >
                    {LANGUAGE_LIST.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="code-level" className="block text-sm font-medium text-foreground">
                    {t("codeExplainer.level")}
                  </label>
                  <select
                    id="code-level"
                    value={level}
                    onChange={(event) => setLevel(event.target.value as ExplanationLevel)}
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  >
                    {LEVELS.map((item) => (
                      <option key={item} value={item}>
                        {levelLabel(item)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="code-editor-area" className="block text-sm font-medium text-foreground">
                  {t("codeExplainer.code")}
                </label>
                <div className="code-editor overflow-hidden rounded-xl border border-border bg-muted/30 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
                  <Editor
                    value={code}
                    onValueChange={setCode}
                    highlight={highlightCode}
                    padding={16}
                    placeholder={t("codeExplainer.placeholder")}
                    textareaId="code-editor-area"
                    className="min-h-[280px] font-mono text-sm"
                    textareaClassName="focus:outline-none"
                    style={{
                      fontFamily: "var(--font-geist-mono), ui-monospace, monospace",
                      fontSize: 14,
                      minHeight: "280px",
                    }}
                  />
                </div>
              </div>

              {error && !explanation ? (
                <p role="alert" className="text-sm text-destructive">
                  {error}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={isLoading}
                className="flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                style={{ backgroundColor: tool?.accent ?? "#16a34a" }}
              >
                {isLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Send className="h-4 w-4" aria-hidden="true" />
                )}
                {isLoading ? t("codeExplainer.loading") : t("codeExplainer.submit")}
              </button>
            </form>

            <ExampleList
              examples={examples}
              locale={locale}
              onSelect={(values) => {
                setLanguage(String(values.language ?? "Python") as CodeLanguage);
                setLevel(String(values.level ?? "Simple") as ExplanationLevel);
                setCode(String(values.code ?? ""));
                setError(null);
              }}
            />
          </>
        }
        output={
          <OutputPanel
            title={t("codeExplainer.outputTitle")}
            content={explanation}
            isLoading={isLoading}
            loadingText={t("codeExplainer.loading")}
            error={error}
            onRetry={() => void explainCode()}
            emptyText={t("codeExplainer.empty")}
            icon={<Code className="h-10 w-10" />}
          />
        }
      />
      {tool ? <ToolHowItWorks howItWorks={tool.howItWorks} /> : null}
    </PageWrapper>
  );
}
