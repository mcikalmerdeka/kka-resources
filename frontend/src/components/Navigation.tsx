"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Bot,
  ChevronDown,
  Heart,
  Home,
  LayoutGrid,
  Menu,
  X,
} from "lucide-react";

import { LanguageToggle } from "@/components/LanguageToggle";
import { ThemeToggle } from "@/components/ThemeToggle";
import { TOOL_CATEGORIES, tools } from "@/data/tools";
import { THEORY_CATEGORIES, theories } from "@/data/theories";
import { pick, useTranslation, type TranslationKey } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type MenuKey = "tools" | "theory";

export function Navigation() {
  const pathname = usePathname();
  const { locale, t } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const closeMenus = () => {
    setOpenMenu(null);
    setMobileOpen(false);
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const topLinks = [
    { href: "/", label: t("nav.home"), icon: Home },
    { href: "/contributions", label: t("nav.contribute"), icon: Heart },
  ];

  const menuItems = openMenu === "tools" ? tools : theories;
  const menuCategories = openMenu === "tools" ? TOOL_CATEGORIES : THEORY_CATEGORIES;
  const menuCategoryPrefix = openMenu === "tools" ? "toolCategory" : "theoryCategory";

  return (
    <nav
      ref={navRef}
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-all duration-200",
        isScrolled
          ? "border-border bg-background/90 shadow-sm backdrop-blur-lg"
          : "border-transparent bg-background/80 backdrop-blur-md"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-3 lg:h-20">
          <Link href="/" onClick={closeMenus} className="group flex shrink-0 items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md transition-shadow group-hover:shadow-lg lg:h-10 lg:w-10">
              <Bot className="h-5 w-5 lg:h-6 lg:w-6" aria-hidden="true" />
            </div>
            <div className="flex flex-col">
              <span className="text-base font-bold tracking-tight text-foreground lg:text-lg">
                KKA Lab
              </span>
              <span className="-mt-0.5 hidden text-[10px] font-medium uppercase tracking-wide text-muted-foreground sm:block">
                {t("nav.brandSub")}
              </span>
            </div>
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            <Link
              href="/"
              className={cn(
                "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isActive("/")
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <Home className="h-4 w-4" aria-hidden="true" />
              {t("nav.home")}
            </Link>

            {(
              [
                {
                  key: "tools" as const,
                  href: "/tools",
                  label: t("nav.tools"),
                  icon: LayoutGrid,
                },
                {
                  key: "theory" as const,
                  href: "/theory",
                  label: t("nav.theory"),
                  icon: BookOpen,
                },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const open = openMenu === item.key;
              return (
                <div
                  key={item.key}
                  className="relative"
                  onMouseEnter={() => setOpenMenu(item.key)}
                  onMouseLeave={() => setOpenMenu(null)}
                >
                  <div className="flex items-center">
                    <Link
                      href={item.href}
                      onClick={closeMenus}
                      className={cn(
                        "flex items-center gap-2 rounded-l-lg px-3 py-2 text-sm font-medium transition-colors",
                        isActive(item.href)
                          ? "bg-primary/10 text-primary"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      )}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      onClick={() => setOpenMenu(open ? null : item.key)}
                      aria-expanded={open}
                      aria-haspopup="true"
                      aria-label={
                        item.key === "tools"
                          ? t("nav.toolsMenuAria")
                          : t("nav.theoryMenuAria")
                      }
                      className={cn(
                        "rounded-r-lg px-1.5 py-2 transition-colors",
                        isActive(item.href)
                          ? "bg-primary/10 text-primary"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      )}
                    >
                      <ChevronDown
                        className={cn(
                          "h-3.5 w-3.5 transition-transform",
                          open && "rotate-180"
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {open ? (
                    <div className="absolute left-1/2 top-full z-50 mt-1 w-[min(90vw,44rem)] -translate-x-1/2 rounded-2xl border border-border bg-card p-5 shadow-xl">
                      <div className="grid max-h-[65vh] grid-cols-2 gap-x-6 gap-y-4 overflow-y-auto scrollbar-thin">
                        {menuCategories.map((category) => {
                          const items = menuItems.filter(
                            (item) => item.category === category
                          );
                          if (items.length === 0) return null;
                          const categoryKey =
                            `${menuCategoryPrefix}.${category}` as TranslationKey;
                          return (
                            <div key={category}>
                              <h3 className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                                {t(categoryKey)}
                              </h3>
                              <div className="space-y-0.5">
                                {items.map((item) => {
                                  const ItemIcon = item.icon;
                                  return (
                                    <Link
                                      key={item.href}
                                      href={item.href}
                                      onClick={closeMenus}
                                      className={cn(
                                        "flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm transition-colors",
                                        pathname === item.href
                                          ? "bg-primary/10 font-medium text-primary"
                                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                                      )}
                                    >
                                      <ItemIcon
                                        className="h-4 w-4 shrink-0"
                                        style={{ color: item.accent }}
                                        aria-hidden="true"
                                      />
                                      <span className="truncate">
                                        {pick(item.title, locale)}
                                      </span>
                                    </Link>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                      <div className="mt-4 border-t border-border pt-3">
                        <Link
                          href={item.href}
                          onClick={closeMenus}
                          className="text-sm font-semibold text-primary hover:underline"
                        >
                          {item.key === "tools"
                            ? t("nav.viewAllTools", { count: tools.length })
                            : t("nav.viewAllTheory", { count: theories.length })}
                        </Link>
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            })}

            <Link
              href="/contributions"
              className={cn(
                "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isActive("/contributions")
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <Heart className="h-4 w-4" aria-hidden="true" />
              {t("nav.contribute")}
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-label={t("nav.toggleMenu")}
              aria-expanded={mobileOpen}
              className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen ? (
        <div className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-border bg-card p-4 shadow-xl scrollbar-thin lg:hidden">
          <div className="space-y-5">
            <div className="flex flex-wrap gap-2">
              {topLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeMenus}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                      isActive(link.href)
                        ? "bg-primary/10 text-primary"
                        : "bg-muted/60 text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    {link.label}
                  </Link>
                );
              })}
            </div>

            {[
              {
                title: t("nav.tools"),
                href: "/tools",
                items: tools,
                categories: TOOL_CATEGORIES,
                prefix: "toolCategory",
              },
              {
                title: t("nav.theory"),
                href: "/theory",
                items: theories,
                categories: THEORY_CATEGORIES,
                prefix: "theoryCategory",
              },
            ].map((section) => (
              <div key={section.href}>
                <Link
                  href={section.href}
                  onClick={closeMenus}
                  className="mb-2 flex items-center justify-between text-sm font-semibold text-foreground"
                >
                  {section.title}
                  <span className="text-xs font-normal text-muted-foreground">
                    {section.items.length}
                  </span>
                </Link>
                <div className="space-y-3">
                  {section.categories.map((category) => {
                    const categoryItems = section.items.filter(
                      (item) => item.category === category
                    );
                    if (categoryItems.length === 0) return null;
                    return (
                      <div key={category}>
                        <h3 className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                          {t(`${section.prefix}.${category}` as TranslationKey)}
                        </h3>
                        <div className="grid grid-cols-1 gap-0.5 sm:grid-cols-2">
                          {categoryItems.map((item) => {
                            const ItemIcon = item.icon;
                            return (
                              <Link
                                key={item.href}
                                href={item.href}
                                onClick={closeMenus}
                                className={cn(
                                  "flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm transition-colors",
                                  pathname === item.href
                                    ? "bg-primary/10 font-medium text-primary"
                                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                                )}
                              >
                                <ItemIcon
                                  className="h-4 w-4 shrink-0"
                                  style={{ color: item.accent }}
                                  aria-hidden="true"
                                />
                                <span className="truncate">
                                  {pick(item.title, locale)}
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </nav>
  );
}
