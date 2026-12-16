"use client";

import { Globe } from "lucide-react";

import { useTranslation } from "@/lib/i18n";
import { LOCALES, type Locale } from "@/lib/preferences-core";
import { cn } from "@/lib/utils";

export function LanguageToggle({ className }: { className?: string }) {
  const { locale, setLocale, t } = useTranslation();

  return (
    <div
      role="group"
      aria-label={t("nav.toggleLanguage")}
      className={cn(
        "inline-flex items-center gap-0.5 rounded-full border border-border bg-background p-0.5 shadow-sm",
        className
      )}
    >
      <Globe
        className="ml-1.5 h-3.5 w-3.5 text-muted-foreground"
        aria-hidden="true"
      />
      {LOCALES.map((item: Locale) => (
        <button
          key={item}
          type="button"
          onClick={() => setLocale(item)}
          aria-pressed={locale === item}
          aria-label={item === "id" ? "Bahasa Indonesia" : "English"}
          className={cn(
            "rounded-full px-2 py-1 text-xs font-semibold uppercase transition-colors",
            locale === item
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          )}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
