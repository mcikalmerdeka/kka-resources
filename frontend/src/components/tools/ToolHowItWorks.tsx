"use client";

import { Lightbulb, ShieldCheck } from "lucide-react";

import { pick, useTranslation, type Localized } from "@/lib/i18n";

export function ToolHowItWorks({ howItWorks }: { howItWorks: Localized }) {
  const { locale, t } = useTranslation();

  return (
    <aside className="mt-6 rounded-2xl border border-border bg-card/70 p-5 text-sm shadow-sm">
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Lightbulb className="h-4 w-4" aria-hidden="true" />
        </div>
        <div className="space-y-1.5">
          <h2 className="font-semibold text-foreground">{t("common.howItWorks")}</h2>
          <p className="leading-relaxed text-muted-foreground">
            {pick(howItWorks, locale)}
          </p>
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {t("common.aiDisclaimer")}
          </p>
        </div>
      </div>
    </aside>
  );
}
