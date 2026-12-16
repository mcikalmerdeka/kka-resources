"use client";

import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  GraduationCap,
  Info,
  Lightbulb,
} from "lucide-react";

import { PageWrapper } from "@/components/PageWrapper";
import { ToolCard } from "@/components/ToolCard";
import type { ArticleBlock } from "@/content/theories/types";
import { getTheoryMeta, theories } from "@/data/theories";
import { getTheoryBySlug } from "@/content/theories";
import { getToolBySlug } from "@/data/tools";
import { pick, useTranslation, type Localized, type TranslationKey } from "@/lib/i18n";
import { cn } from "@/lib/utils";

function renderBlock(block: ArticleBlock, locale: "id" | "en") {
  switch (block.type) {
    case "paragraph":
      return (
        <p className="whitespace-pre-line text-[15px] leading-relaxed text-muted-foreground">
          {pick(block.text, locale)}
        </p>
      );
    case "heading":
      return (
        <h3 className="pt-2 text-lg font-semibold text-foreground">
          {pick(block.text, locale)}
        </h3>
      );
    case "list":
      return block.ordered ? (
        <ol className="ml-5 list-decimal space-y-2 text-[15px] leading-relaxed text-muted-foreground">
          {block.items.map((item, index) => (
            <li key={index} className="pl-1">
              {pick(item, locale)}
            </li>
          ))}
        </ol>
      ) : (
        <ul className="ml-5 list-disc space-y-2 text-[15px] leading-relaxed text-muted-foreground">
          {block.items.map((item, index) => (
            <li key={index} className="pl-1">
              {pick(item, locale)}
            </li>
          ))}
        </ul>
      );
    case "callout": {
      const tone = block.tone ?? "info";
      const styles = {
        info: "border-blue-500/30 bg-blue-500/10 text-blue-900 dark:text-blue-100",
        warning:
          "border-amber-500/30 bg-amber-500/10 text-amber-900 dark:text-amber-100",
        tip: "border-emerald-500/30 bg-emerald-500/10 text-emerald-900 dark:text-emerald-100",
      }[tone];
      const Icon = tone === "warning" ? AlertTriangle : tone === "tip" ? Lightbulb : Info;
      return (
        <div className={cn("rounded-xl border p-4", styles)}>
          <div className="flex items-start gap-3">
            <Icon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <div className="space-y-1">
              {block.title ? (
                <p className="font-semibold">{pick(block.title, locale)}</p>
              ) : null}
              <p className="whitespace-pre-line text-sm leading-relaxed opacity-90">
                {pick(block.text, locale)}
              </p>
            </div>
          </div>
        </div>
      );
    }
    case "example":
      return (
        <div className="rounded-xl border border-border bg-muted/50 p-4">
          {block.title ? (
            <p className="mb-1 text-sm font-semibold text-foreground">
              {pick(block.title, locale)}
            </p>
          ) : null}
          <p className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
            {pick(block.text, locale)}
          </p>
        </div>
      );
    case "table":
      return (
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full border-collapse text-left text-sm">
            <thead className="bg-muted">
              <tr>
                {block.headers.map((header, index) => (
                  <th
                    key={index}
                    className="border-b border-border px-4 py-2.5 font-semibold text-foreground"
                  >
                    {pick(header, locale)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {block.rows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, cellIndex) => (
                    <td
                      key={cellIndex}
                      className="px-4 py-2.5 align-top text-muted-foreground"
                    >
                      {pick(cell, locale)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    default:
      return null;
  }
}

function TOC({
  sections,
  label,
  locale,
  onNavigate,
}: {
  sections: { id: string; title: Localized }[];
  label: string;
  locale: "id" | "en";
  onNavigate?: () => void;
}) {
  return (
    <nav aria-label={label}>
      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </p>
      <ul className="space-y-1.5 border-l border-border pl-3 text-sm">
        {sections.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              onClick={onNavigate}
              className="block text-muted-foreground transition-colors hover:text-primary"
            >
              {pick(section.title, locale)}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function TheoryArticleView({ slug }: { slug: string }) {
  const { locale, t } = useTranslation();
  const meta = getTheoryMeta(slug);

  if (!meta) return null;

  const article = getTheoryBySlug(slug);
  if (!article) return null;

  const Icon = meta.icon;
  const categoryKey = `theoryCategory.${meta.category}` as TranslationKey;
  const relatedTools = article.relatedToolSlugs
    .map((toolSlug) => getToolBySlug(toolSlug))
    .filter((tool): tool is NonNullable<typeof tool> => Boolean(tool));
  const currentIndex = theories.findIndex((item) => item.slug === slug);
  const previous = currentIndex > 0 ? theories[currentIndex - 1] : null;
  const next =
    currentIndex >= 0 && currentIndex < theories.length - 1
      ? theories[currentIndex + 1]
      : null;

  const tocItems = article.sections.map((section) => ({
    id: section.id,
    title: section.title,
  }));

  return (
    <PageWrapper
      header={{
        title: pick(article.title, locale),
        description: t(categoryKey),
        icon: <Icon className="h-6 w-6" />,
        accent: meta.accent,
      }}
    >
      <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_16rem]">
        <article className="min-w-0 space-y-8">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 font-semibold text-primary">
              <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
              {t(categoryKey)}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 font-medium text-muted-foreground">
              {t("common.phaseBadge", { phase: meta.phaseLabel })}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 font-medium text-muted-foreground">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {t("common.readingTime", { minutes: meta.readMinutes })}
            </span>
          </div>

          <p className="text-lg leading-relaxed text-foreground">
            {pick(article.description, locale)}
          </p>

          <details className="rounded-xl border border-border bg-card p-4 xl:hidden">
            <summary className="cursor-pointer text-sm font-semibold text-foreground">
              {t("theory.inThisArticle")}
            </summary>
            <div className="mt-3">
              <TOC sections={tocItems} label={t("theory.inThisArticle")} locale={locale} />
            </div>
          </details>

          <div className="space-y-10">
            {article.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-28 space-y-4"
              >
                <h2 className="border-b border-border pb-2 font-display text-2xl font-bold text-foreground">
                  {pick(section.title, locale)}
                </h2>
                {section.blocks.map((block, index) => (
                  <div key={index}>{renderBlock(block, locale)}</div>
                ))}
              </section>
            ))}
          </div>

          <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
            <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-foreground">
              <CheckCircle2 className="h-5 w-5 text-success" aria-hidden="true" />
              {t("theory.takeaways")}
            </h2>
            <ul className="space-y-3">
              {article.takeaways.map((takeaway, index) => (
                <li key={index} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                  <span>{pick(takeaway, locale)}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-border bg-muted/40 p-6">
            <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-foreground">
              <Lightbulb className="h-5 w-5 text-warning" aria-hidden="true" />
              {t("theory.discussion")}
            </h2>
            <ol className="space-y-3">
              {article.discussion.map((question, index) => (
                <li key={index} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-card text-xs font-semibold text-foreground shadow-sm">
                    {index + 1}
                  </span>
                  <span>{pick(question, locale)}</span>
                </li>
              ))}
            </ol>
          </section>

          {relatedTools.length > 0 ? (
            <section>
              <h2 className="mb-4 text-xl font-bold text-foreground">
                {t("common.relatedTools")}
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {relatedTools.map((tool) => (
                  <ToolCard key={tool.slug} tool={tool} />
                ))}
              </div>
            </section>
          ) : null}

          <div className="flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
            <Link
              href="/theory"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {t("common.backToTheory")}
            </Link>
            <div className="flex flex-wrap gap-3">
              {previous ? (
                <Link
                  href={previous.href}
                  className="inline-flex max-w-xs items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 text-sm text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{pick(previous.title, locale)}</span>
                </Link>
              ) : null}
              {next ? (
                <Link
                  href={next.href}
                  className="inline-flex max-w-xs items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 text-sm text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  <span className="truncate">{pick(next.title, locale)}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              ) : null}
            </div>
          </div>
        </article>

        <aside className="hidden xl:block">
          <div className="sticky top-24 rounded-2xl border border-border bg-card p-5 shadow-sm">
            <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-foreground">
              <BookOpen className="h-4 w-4 text-primary" aria-hidden="true" />
              {t("theory.inThisArticle")}
            </div>
            <TOC sections={tocItems} label={t("theory.inThisArticle")} locale={locale} />
            <div className="mt-5 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
              {t("common.aiDisclaimer")}
            </div>
          </div>
        </aside>
      </div>
    </PageWrapper>
  );
}
