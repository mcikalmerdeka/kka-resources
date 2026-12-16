"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";

import { getToolBySlug } from "@/data/tools";
import { getTheoryMeta } from "@/data/theories";
import { pick, useTranslation } from "@/lib/i18n";

export function Breadcrumbs() {
  const pathname = usePathname();
  const { locale, t } = useTranslation();

  if (pathname === "/") return null;

  const segments = pathname.split("/").filter(Boolean);

  const labelFor = (segment: string) => {
    if (segment === "tools") return t("nav.tools");
    if (segment === "theory") return t("nav.theory");
    if (segment === "contributions") return t("nav.contribute");
    const tool = getToolBySlug(segment);
    if (tool) return pick(tool.title, locale);
    const theory = getTheoryMeta(segment);
    if (theory) return pick(theory.title, locale);
    return segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, " ");
  };

  const breadcrumbs = segments.map((segment, index) => ({
    href: "/" + segments.slice(0, index + 1).join("/"),
    label: labelFor(segment),
    isLast: index === segments.length - 1,
  }));

  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm">
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-primary"
      >
        <Home className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="hidden sm:inline">{t("nav.home")}</span>
      </Link>

      {breadcrumbs.map((crumb) => (
        <div key={crumb.href} className="flex min-w-0 items-center gap-1.5">
          <ChevronRight
            className="h-3.5 w-3.5 shrink-0 text-muted-foreground/60"
            aria-hidden="true"
          />
          {crumb.isLast ? (
            <span className="max-w-[220px] truncate font-medium text-foreground sm:max-w-xs">
              {crumb.label}
            </span>
          ) : (
            <Link
              href={crumb.href}
              className="max-w-[160px] truncate text-muted-foreground transition-colors hover:text-primary sm:max-w-xs"
            >
              {crumb.label}
            </Link>
          )}
        </div>
      ))}
    </nav>
  );
}
