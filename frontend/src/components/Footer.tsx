"use client";

import Link from "next/link";
import { Bot, Github, Heart, Instagram, Linkedin, MapPin } from "lucide-react";

import { tools } from "@/data/tools";
import { theories } from "@/data/theories";
import { pick, useTranslation } from "@/lib/i18n";

export function Footer() {
  const { locale, t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 py-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Link href="/" className="mb-4 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 text-white">
                <Bot className="h-5 w-5" aria-hidden="true" />
              </div>
              <span className="text-lg font-bold text-foreground">KKA Lab</span>
            </Link>
            <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
              {t("footer.tagline")}
            </p>
            <div className="mb-5 flex items-center gap-3">
              <a
                href="https://www.linkedin.com/in/mcikalmerdeka"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://github.com/mcikalmerdeka"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://www.instagram.com/cikalmerdeka/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted text-muted-foreground transition-colors hover:bg-pink-500/10 hover:text-pink-600"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/contributions"
                  className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-primary"
                >
                  <Heart className="h-4 w-4" aria-hidden="true" />
                  {t("footer.contribute")}
                </Link>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {t("footer.location")}
              </li>
              <li>
                <a
                  href="https://github.com/mcikalmerdeka/kka-resources"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-primary"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  {t("footer.openSource")}
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-foreground">
              {t("footer.tools")}
            </h3>
            <div className="grid max-h-72 grid-cols-2 gap-x-4 overflow-y-auto pr-2 scrollbar-thin">
              {tools.map((tool) => (
                <Link
                  key={tool.href}
                  href={tool.href}
                  className="truncate py-1 text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {pick(tool.title, locale)}
                </Link>
              ))}
            </div>
            <Link
              href="/tools"
              className="mt-2 inline-block text-sm font-medium text-primary hover:underline"
            >
              {t("footer.allTools")}
            </Link>
          </div>

          <div className="lg:col-span-4">
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-foreground">
              {t("footer.theory")}
            </h3>
            <div className="grid max-h-72 grid-cols-2 gap-x-4 overflow-y-auto pr-2 scrollbar-thin">
              {theories.map((theory) => (
                <Link
                  key={theory.href}
                  href={theory.href}
                  className="truncate py-1 text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {pick(theory.title, locale)}
                </Link>
              ))}
            </div>
            <Link
              href="/theory"
              className="mt-2 inline-block text-sm font-medium text-primary hover:underline"
            >
              {t("footer.allTheory")}
            </Link>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-border py-6 sm:flex-row">
          <p className="text-center text-sm text-muted-foreground sm:text-left">
            {t("footer.rights", { year: currentYear })}
          </p>
          <p className="flex items-center gap-1 text-sm text-muted-foreground">
            {t("footer.madeWith")}
            <Heart className="h-3.5 w-3.5 fill-red-400 text-red-400" aria-hidden="true" />
          </p>
        </div>
      </div>
    </footer>
  );
}
