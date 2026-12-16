"use client";

import { useState } from "react";
import Link from "next/link";
import { BookOpen, ChevronDown, ExternalLink, LayoutGrid } from "lucide-react";

import { GlassDonut } from "@/components/GlassDonut";
import { TheoryCard } from "@/components/TheoryCard";
import { ToolCard } from "@/components/ToolCard";
import { theories } from "@/data/theories";
import { tools } from "@/data/tools";
import { useTranslation } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type TabKey = "implementations" | "theory";

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabKey>("implementations");
  const { t } = useTranslation();

  const scrollToContent = () => {
    requestAnimationFrame(() => {
      document
        .getElementById("content-section")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const openTab = (tab: TabKey) => {
    setActiveTab(tab);
    scrollToContent();
  };

  return (
    <div className="bg-background">
      <section className="relative min-h-[calc(100vh-5rem)] overflow-hidden lg:min-h-[780px]">
        <GlassDonut />

        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-5rem)] max-w-7xl items-center px-4 sm:px-6 lg:min-h-[780px] lg:px-8">
          <div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div className="flex flex-col items-start space-y-6 pb-16 pt-16 lg:pb-0 lg:pt-0">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 backdrop-blur-sm">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-primary">
                  {t("home.badge")}
                </span>
              </div>

              <h1 className="font-display text-5xl font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-6xl md:text-7xl lg:text-8xl">
                {t("home.heroTitle")}
                <br />
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-indigo-400">
                  {t("home.heroAccent")}
                </span>
              </h1>

              <p className="max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
                {t("home.heroSubtitle")}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => openTab("implementations")}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition-all hover:scale-[1.02] hover:shadow-xl sm:px-6 sm:py-3"
                >
                  <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                  {t("home.ctaTools")}
                  <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => openTab("theory")}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-5 py-2.5 text-sm font-semibold text-foreground shadow-sm backdrop-blur transition-all hover:bg-card hover:shadow-md sm:px-6 sm:py-3"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  {t("home.ctaTheory")}
                  <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-medium text-muted-foreground">
                <span className="rounded-full bg-muted px-3 py-1">
                  {t("home.toolsCount", { count: tools.length })}
                </span>
                <span className="rounded-full bg-muted px-3 py-1">
                  {t("home.theoryCount", { count: theories.length })}
                </span>
                <span className="rounded-full bg-muted px-3 py-1">
                  GPT-6 Luna
                </span>
              </div>

              <div className="pt-2">
                <Link
                  href="/contributions"
                  className="group inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                >
                  <span className="border-b border-border pb-0.5 transition-colors group-hover:border-primary">
                    {t("home.contributeCta")}
                  </span>
                  <ExternalLink
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            <div className="hidden lg:block" aria-hidden="true" />
          </div>
        </div>
      </section>

      <div id="content-section" className="mx-auto max-w-7xl scroll-mt-20 px-4 pb-14 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div
            role="tablist"
            aria-label={t("home.tabAria")}
            className="mb-3 flex items-center gap-5 border-b border-border"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "implementations"}
              onClick={() => setActiveTab("implementations")}
              className={cn(
                "flex items-center gap-2 border-b-2 pb-2.5 text-lg font-semibold transition-colors sm:text-xl",
                activeTab === "implementations"
                  ? "border-primary text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              <LayoutGrid className="h-4 w-4" aria-hidden="true" />
              {t("home.toolsTab")}
              <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-semibold text-muted-foreground">
                {tools.length}
              </span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "theory"}
              onClick={() => setActiveTab("theory")}
              className={cn(
                "flex items-center gap-2 border-b-2 pb-2.5 text-lg font-semibold transition-colors sm:text-xl",
                activeTab === "theory"
                  ? "border-primary text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              {t("home.theoryTab")}
              <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-semibold text-muted-foreground">
                {theories.length}
              </span>
            </button>
          </div>
          <p className="text-sm text-muted-foreground sm:text-base">
            {activeTab === "implementations"
              ? t("home.toolsDesc")
              : t("home.theoryDesc")}
          </p>
        </div>

        {activeTab === "implementations" ? (
          <div
            key="implementations"
            role="tabpanel"
            className="grid animate-fade-in-up grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {tools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        ) : (
          <div
            key="theory"
            role="tabpanel"
            className="grid animate-fade-in-up grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {theories.map((theory) => (
              <TheoryCard key={theory.slug} theory={theory} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
