"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import { usePathname } from "next/navigation";

import { AiSettingsBar } from "@/components/AiSettingsBar";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Sidebar } from "@/components/Sidebar";
import { useTranslation } from "@/lib/i18n";
import { cn } from "@/lib/utils";

interface PageWrapperProps {
  children: React.ReactNode;
  className?: string;
  showSidebar?: boolean;
  showBreadcrumbs?: boolean;
  header?: {
    title: string;
    description?: string;
    icon?: React.ReactNode;
    color?: string;
    accent?: string;
  };
}

export function PageWrapper({
  children,
  className,
  showSidebar = true,
  showBreadcrumbs = true,
  header,
}: PageWrapperProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();
  const { t } = useTranslation();
  const showSettingsBar = pathname.startsWith("/tools");

  return (
    <div className="min-h-screen bg-background pt-16 lg:pt-20">
      <div className="flex">
        {showSidebar ? (
          <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        ) : null}

        <div className={cn("min-w-0 flex-1", showSidebar && "lg:ml-0")}>
          <div className={cn("px-4 py-6 sm:px-6 lg:px-8 lg:py-8", className)}>
            {showSidebar ? (
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="mb-4 inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium text-foreground shadow-sm transition-colors hover:bg-muted lg:hidden"
              >
                <Menu className="h-4 w-4" aria-hidden="true" />
                {header?.title ?? t("nav.toggleMenu")}
              </button>
            ) : null}

            {showBreadcrumbs ? (
              <div className="mb-5">
                <Breadcrumbs />
              </div>
            ) : null}

            {header ? (
              <header
                className="mb-7 overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
                style={
                  header.accent
                    ? {
                        background: `linear-gradient(135deg, ${header.accent}1c, transparent 70%)`,
                        borderColor: `${header.accent}40`,
                      }
                    : undefined
                }
              >
                <div className="flex flex-wrap items-center gap-4 px-6 py-6 lg:px-8 lg:py-7">
                  {header.icon ? (
                    <div
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
                      style={
                        header.accent
                          ? {
                              backgroundColor: `${header.accent}22`,
                              color: header.accent,
                            }
                          : undefined
                      }
                    >
                      {header.icon}
                    </div>
                  ) : null}
                  <div className="min-w-0 flex-1">
                    {header.description ? (
                      <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        {header.description}
                      </p>
                    ) : null}
                    <h1 className="font-display text-3xl font-bold leading-tight text-foreground lg:text-4xl">
                      {header.title}
                    </h1>
                  </div>
                </div>
              </header>
            ) : null}

            {showSettingsBar ? <AiSettingsBar /> : null}

            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
