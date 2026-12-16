"use client";

import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";

import type { TheoryMeta } from "@/data/theories";
import { pick, useTranslation, type TranslationKey } from "@/lib/i18n";

export function TheoryCard({ theory }: { theory: TheoryMeta }) {
  const { locale, t } = useTranslation();
  const Icon = theory.icon;
  const categoryKey = `theoryCategory.${theory.category}` as TranslationKey;

  return (
    <Link
      href={theory.href}
      className="group flex h-full flex-col rounded-2xl border border-border bg-card p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <div
          className="flex h-11 w-11 items-center justify-center rounded-xl transition-transform group-hover:scale-105"
          style={{ backgroundColor: `${theory.accent}1f`, color: theory.accent }}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <span className="rounded-full bg-muted px-2.5 py-1 text-[11px] font-semibold text-muted-foreground">
          {t("common.phaseBadge", { phase: theory.phaseLabel })}
        </span>
      </div>

      <span className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
        {t(categoryKey)}
      </span>
      <h3 className="mb-2 text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
        {pick(theory.title, locale)}
      </h3>
      <p className="mb-4 flex-1 text-sm leading-relaxed text-muted-foreground">
        {pick(theory.description, locale)}
      </p>
      <div className="flex items-center justify-between gap-2 text-sm">
        <span className="inline-flex items-center gap-1.5 font-semibold text-primary">
          {t("theory.readMore")}
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          {t("common.readingTime", { minutes: theory.readMinutes })}
        </span>
      </div>
    </Link>
  );
}
