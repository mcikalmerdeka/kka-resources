"use client";

import { useMemo, useState } from "react";
import { BookOpen } from "lucide-react";

import { SearchFilterBar } from "@/components/Directories/SearchFilterBar";
import { PageWrapper } from "@/components/PageWrapper";
import { TheoryCard } from "@/components/TheoryCard";
import { THEORY_CATEGORIES, theories } from "@/data/theories";
import { pick, useTranslation, type TranslationKey } from "@/lib/i18n";

const PHASES = ["C", "D", "E", "F"];

export function TheoryDirectory() {
  const { locale, t } = useTranslation();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [phase, setPhase] = useState("all");

  const categoryOptions = useMemo(
    () =>
      THEORY_CATEGORIES.map((item) => ({
        value: item,
        label: t(`theoryCategory.${item}` as TranslationKey),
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
    return theories.filter((theory) => {
      if (category !== "all" && theory.category !== category) return false;
      if (phase !== "all" && !theory.phases.includes(phase)) return false;
      if (!query) return true;
      const haystack = `${pick(theory.title, locale)} ${pick(theory.description, locale)}`.toLowerCase();
      return haystack.includes(query);
    });
  }, [category, locale, phase, search]);

  return (
    <PageWrapper
      header={{
        title: t("theoryDir.title"),
        icon: <BookOpen className="h-6 w-6" />,
        accent: "#4f46e5",
      }}
    >
      <p className="mb-6 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
        {t("theoryDir.subtitle", { count: theories.length })}
      </p>

      <SearchFilterBar
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder={t("theoryDir.searchPlaceholder")}
        categoryLabel={t("theoryDir.filterCategory")}
        categoryValue={category}
        onCategoryChange={setCategory}
        categories={categoryOptions}
        allCategoryLabel={t("common.all")}
        phaseLabel={t("theoryDir.filterPhase")}
        phaseValue={phase}
        onPhaseChange={setPhase}
        phases={phaseOptions}
        allPhaseLabel={t("common.all")}
      />

      <p className="mb-4 text-sm text-muted-foreground" role="status">
        {t("theoryDir.count", { shown: filtered.length, total: theories.length })}
      </p>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 pb-8 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((theory) => (
            <TheoryCard key={theory.slug} theory={theory} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-border p-12 text-center">
          <BookOpen className="h-10 w-10 text-muted-foreground/40" aria-hidden="true" />
          <h2 className="text-lg font-semibold text-foreground">
            {t("theoryDir.emptyTitle")}
          </h2>
          <p className="text-sm text-muted-foreground">
            {t("theoryDir.emptyDesc")}
          </p>
        </div>
      )}
    </PageWrapper>
  );
}
