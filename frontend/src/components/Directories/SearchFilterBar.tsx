"use client";

import { Search, X } from "lucide-react";

import { useTranslation } from "@/lib/i18n";

interface FilterOption {
  value: string;
  label: string;
}

interface SearchFilterBarProps {
  search: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder: string;
  categoryLabel: string;
  categoryValue: string;
  onCategoryChange: (value: string) => void;
  categories: FilterOption[];
  allCategoryLabel: string;
  phaseLabel: string;
  phaseValue: string;
  onPhaseChange: (value: string) => void;
  phases: FilterOption[];
  allPhaseLabel: string;
}

export function SearchFilterBar({
  search,
  onSearchChange,
  searchPlaceholder,
  categoryLabel,
  categoryValue,
  onCategoryChange,
  categories,
  allCategoryLabel,
  phaseLabel,
  phaseValue,
  onPhaseChange,
  phases,
  allPhaseLabel,
}: SearchFilterBarProps) {
  const { t } = useTranslation();
  const chipClass = (active: boolean) =>
    `rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
      active
        ? "border-primary bg-primary text-primary-foreground shadow-sm"
        : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
    }`;

  return (
    <div className="mb-6 space-y-4 rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-5">
      <div className="relative">
        <label htmlFor="directory-search" className="sr-only">
          {searchPlaceholder}
        </label>
        <Search
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <input
          id="directory-search"
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder={searchPlaceholder}
          className="w-full rounded-xl border border-border bg-background py-2.5 pl-9 pr-9 text-sm text-foreground shadow-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
        {search ? (
          <button
            type="button"
            onClick={() => onSearchChange("")}
            aria-label={t("common.clearSearch")}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        ) : null}
      </div>

      <div className="flex flex-col gap-3 md:flex-row md:gap-8">
        <div>
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            {categoryLabel}
          </p>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              aria-pressed={categoryValue === "all"}
              onClick={() => onCategoryChange("all")}
              className={chipClass(categoryValue === "all")}
            >
              {allCategoryLabel}
            </button>
            {categories.map((category) => (
              <button
                key={category.value}
                type="button"
                aria-pressed={categoryValue === category.value}
                onClick={() => onCategoryChange(category.value)}
                className={chipClass(categoryValue === category.value)}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            {phaseLabel}
          </p>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              aria-pressed={phaseValue === "all"}
              onClick={() => onPhaseChange("all")}
              className={chipClass(phaseValue === "all")}
            >
              {allPhaseLabel}
            </button>
            {phases.map((phase) => (
              <button
                key={phase.value}
                type="button"
                aria-pressed={phaseValue === phase.value}
                onClick={() => onPhaseChange(phase.value)}
                className={chipClass(phaseValue === phase.value)}
              >
                {phase.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
