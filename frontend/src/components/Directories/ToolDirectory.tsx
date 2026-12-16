"use client";

import { useMemo, useState } from "react";
import { LayoutGrid } from "lucide-react";

import { SearchFilterBar } from "@/components/Directories/SearchFilterBar";
import { PageWrapper } from "@/components/PageWrapper";
import { ToolCard } from "@/components/ToolCard";
import { TOOL_CATEGORIES, tools } from "@/data/tools";
import { pick, useTranslation, type TranslationKey } from "@/lib/i18n";

const PHASES = ["C", "D", "E", "F"];

export function ToolDirectory() {
  const { locale, t } = useTranslation();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [phase, setPhase] = useState("all");

  const categoryOptions = useMemo(
    () =>
      TOOL_CATEGORIES.map((item) => ({
        value: item,
        label: t(`toolCategory.${item}` as TranslationKey),
      })),
    [t]
  );

  const phaseOptions = useMemo(
    () =>
      PHASES.map((item) => ({
        value: item,
        label: t("common.phaseBadge", { phase: item }),
      })),
    [t]
  );

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return tools.filter((tool) => {
      if (category !== "all" && tool.category !== category) return false;
      if (phase !== "all" && !tool.phases.includes(phase)) return false;
      if (!query) return true;
      const haystack = `${pick(tool.title, locale)} ${pick(tool.description, locale)} ${t(`toolCategory.${tool.category}` as TranslationKey)} ${pick(tool.howItWorks, locale)}`.toLowerCase();
      return haystack.includes(query);
    });
  }, [category, locale, phase, search, t]);

  return (
    <PageWrapper
      header={{
        title: t("toolsDir.title"),
        icon: <LayoutGrid className="h-6 w-6" />,
        accent: "#2563eb",
      }}
    >
      <p className="mb-6 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
        {t("toolsDir.subtitle", { count: tools.length })}
      </p>

      <SearchFilterBar
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder={t("toolsDir.searchPlaceholder")}
        categoryLabel={t("toolsDir.filterCategory")}
        categoryValue={category}
        onCategoryChange={setCategory}
        categories={categoryOptions}
        allCategoryLabel={t("common.all")}
        phaseLabel={t("toolsDir.filterPhase")}
        phaseValue={phase}
        onPhaseChange={setPhase}
        phases={phaseOptions}
        allPhaseLabel={t("common.all")}
      />

      <p className="mb-4 text-sm text-muted-foreground" role="status">
        {t("toolsDir.count", { shown: filtered.length, total: tools.length })}
      </p>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 pb-8 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-border p-12 text-center">
          <LayoutGrid className="h-10 w-10 text-muted-foreground/40" aria-hidden="true" />
          <h2 className="text-lg font-semibold text-foreground">
            {t("toolsDir.emptyTitle")}
          </h2>
          <p className="text-sm text-muted-foreground">{t("toolsDir.emptyDesc")}</p>
        </div>
      )}
    </PageWrapper>
  );
}
