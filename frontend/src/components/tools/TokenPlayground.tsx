"use client";

import { useMemo, useState } from "react";
import { Hash, Info } from "lucide-react";

import { analyzeApproxTokens } from "@/lib/tokens";
import { useTranslation } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const CHIP_STYLES = [
  "bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/30",
  "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
  "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30",
  "bg-pink-500/15 text-pink-700 dark:text-pink-300 border-pink-500/30",
  "bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/30",
];

const EXAMPLES = [
  {
    id: "Kecerdasan artifisial membantu siswa belajar dengan cara yang menyenangkan.",
    en: "Artificial intelligence helps students learn in engaging ways.",
  },
  {
    id: "Halo, apa kabar? Saya sedang belajar tokenisasi!",
    en: "Hello, how are you? I am learning tokenization!",
  },
  {
    id: "internationalization + 12345 = 12.5%",
    en: "internationalization + 12345 = 12.5%",
  },
];

function displayPiece(piece: string): string {
  if (piece === "\n") return "↵";
  if (piece === " ") return "␣";
  return piece;
}

export function TokenPlayground() {
  const { locale, t } = useTranslation();
  const [text, setText] = useState("");
  const stats = useMemo(() => analyzeApproxTokens(text), [text]);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
      <div className="space-y-4 lg:col-span-2">
        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
          <label
            htmlFor="token-input"
            className="mb-2 block text-sm font-medium text-foreground"
          >
            {t("token.inputLabel")}
          </label>
          <textarea
            id="token-input"
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder={t("token.inputPlaceholder")}
            rows={6}
            className="w-full resize-y rounded-xl border border-border bg-background p-3 text-sm text-foreground shadow-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />

          <div className="mt-4">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {t("common.examples")}
            </p>
            <div className="flex flex-wrap gap-2">
              {EXAMPLES.map((example, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setText(example[locale])}
                  className="rounded-full border border-border bg-background px-3 py-1.5 text-left text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
                >
                  {example[locale]}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {[
            { label: t("token.statsTokens"), value: stats.approxCount },
            { label: t("token.statsChars"), value: stats.characters },
            { label: t("token.statsWords"), value: stats.words },
            { label: t("token.statsRatio"), value: stats.charsPerToken },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-border bg-card p-4 text-center shadow-sm"
            >
              <div className="text-2xl font-bold text-foreground">{item.value}</div>
              <div className="mt-1 text-xs text-muted-foreground">{item.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4 lg:col-span-3">
        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-foreground">
            <Hash className="h-5 w-5 text-primary" aria-hidden="true" />
            {t("token.piecesTitle")}
          </h2>

          {stats.pieces.length > 0 ? (
            <div className="flex flex-wrap gap-2" aria-label={t("token.piecesTitle")}>
              {stats.pieces.map((piece, index) => (
                <span
                  key={`${index}-${piece}`}
                  className={cn(
                    "rounded-lg border px-2.5 py-1 font-mono text-sm font-medium",
                    CHIP_STYLES[index % CHIP_STYLES.length]
                  )}
                  title={JSON.stringify(piece)}
                  aria-label={displayPiece(piece)}
                >
                  {displayPiece(piece)}
                </span>
              ))}
            </div>
          ) : (
            <p className="rounded-xl border-2 border-dashed border-border p-8 text-center text-sm text-muted-foreground">
              {t("token.noText")}
            </p>
          )}

          <div className="mt-5 flex items-start gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-800 dark:text-amber-200">
            <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <p>{t("token.disclaimer")}</p>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-muted/40 p-5 text-sm sm:p-6">
          <h2 className="mb-3 text-lg font-semibold text-foreground">
            {t("token.explanationTitle")}
          </h2>
          <ul className="space-y-2.5 text-muted-foreground">
            <li>{t("token.explanation1")}</li>
            <li>{t("token.explanation2")}</li>
            <li>{t("token.explanation3")}</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
