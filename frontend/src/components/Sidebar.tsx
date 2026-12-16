"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronLeft, X } from "lucide-react";

import { TOOL_CATEGORIES, tools } from "@/data/tools";
import { THEORY_CATEGORIES, theories } from "@/data/theories";
import { pick, useTranslation, type TranslationKey } from "@/lib/i18n";
import { cn } from "@/lib/utils";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const { locale, t } = useTranslation();
  const isToolsPage = pathname.startsWith("/tools");
  const isTheoryPage = pathname.startsWith("/theory");
  const isVisible = isToolsPage || isTheoryPage;

  if (!isVisible) return null;

  const sectionTitle = isToolsPage ? t("nav.tools") : t("nav.theory");
  const categories = isToolsPage ? TOOL_CATEGORIES : THEORY_CATEGORIES;
  const items = isToolsPage ? tools : theories;

  return (
    <>
      {isOpen ? (
        <button
          type="button"
          aria-label={t("common.close")}
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      ) : null}

      <aside
        className={cn(
          "fixed left-0 top-16 z-40 h-[calc(100vh-4rem)] w-72 shrink-0 overflow-y-auto border-r border-border bg-card transition-transform duration-200 scrollbar-thin lg:sticky lg:top-20 lg:h-[calc(100vh-5rem)] lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="p-4 lg:p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {sectionTitle}
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted lg:hidden"
              aria-label={t("common.close")}
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <nav className="space-y-4">
            {categories.map((category) => {
              const categoryItems = items.filter(
                (item) => item.category === category
              );
              if (categoryItems.length === 0) return null;
              const categoryKey = `${
                isToolsPage ? "toolCategory" : "theoryCategory"
              }.${category}` as TranslationKey;

              return (
                <div key={category}>
                  <h3 className="mb-1.5 px-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/80">
                    {t(categoryKey)}
                  </h3>
                  <div className="space-y-0.5">
                    {categoryItems.map((item) => {
                      const active = pathname === item.href;
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={onClose}
                          className={cn(
                            "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm transition-colors",
                            active
                              ? "bg-primary/10 font-semibold text-primary"
                              : "text-muted-foreground hover:bg-muted hover:text-foreground"
                          )}
                        >
                          <Icon
                            className="h-4 w-4 shrink-0"
                            style={{ color: active ? undefined : item.accent }}
                            aria-hidden="true"
                          />
                          <span className="truncate">{pick(item.title, locale)}</span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </nav>

          <div className="mt-6 border-t border-border pt-4">
            <Link
              href="/"
              onClick={onClose}
              className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              {t("nav.backHome")}
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}
