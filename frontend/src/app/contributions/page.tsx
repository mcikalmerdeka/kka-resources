"use client";

import { Lightbulb } from "lucide-react";

import { PageWrapper } from "@/components/PageWrapper";
import { useTranslation } from "@/lib/i18n";

const CONTRIBUTION_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSdVNuw-BfmtEdPzyd9BDeTeM5AYDcPKxqVmnFguoJYxB-U3rA/viewform?usp=sharing&ouid=106340406013856519623";

const externalToolClass =
  "inline-flex items-center rounded-lg border border-border bg-muted/50 px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted";

export default function ContributionsPage() {
  const { t } = useTranslation();

  return (
    <PageWrapper
      header={{
        title: t("contrib.title"),
        description: t("contrib.subtitle"),
        icon: <Lightbulb className="h-6 w-6" />,
        accent: "#eab308",
      }}
      showSidebar={false}
    >
      <p className="mx-auto mb-10 max-w-2xl text-center text-lg leading-relaxed text-muted-foreground">
        {t("contrib.intro")}
      </p>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/15 text-blue-600 dark:text-blue-400">
            <Lightbulb className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="mb-3 text-2xl font-bold text-foreground">
            {t("contrib.card1Title")}
          </h2>
          <p className="mb-6 text-muted-foreground">{t("contrib.card1Desc")}</p>

          <div className="space-y-6">
            <div className="flex gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                1
              </span>
              <div>
                <h3 className="mb-1 font-semibold text-foreground">
                  {t("contrib.step1Title")}
                </h3>
                <p className="mb-2 text-sm text-muted-foreground">
                  {t("contrib.step1Desc")}
                </p>
                <a
                  href={CONTRIBUTION_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-primary hover:underline"
                >
                  {t("contrib.fillForm")} ↗
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                2
              </span>
              <div>
                <h3 className="mb-1 font-semibold text-foreground">
                  {t("contrib.step2Title")}
                </h3>
                <p className="mb-3 text-sm text-muted-foreground">
                  {t("contrib.step2Desc")}
                </p>
                <div className="flex flex-wrap gap-2">
                  <a
                    href="https://www.canva.com/ai/code"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={externalToolClass}
                  >
                    {t("contrib.canvaLabel")} ↗
                  </a>
                  <a
                    href="https://aistudio.google.com/app/prompts/new_chat?model=gemini-3-pro-preview"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={externalToolClass}
                  >
                    {t("contrib.geminiLabel")} ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/15 text-purple-600 dark:text-purple-400">
            <Lightbulb className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="mb-3 text-2xl font-bold text-foreground">
            {t("contrib.card2Title")}
          </h2>
          <p className="mb-6 text-muted-foreground">{t("contrib.card2Desc")}</p>

          <div className="space-y-6">
            <div className="flex gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-purple-500/10 text-sm font-semibold text-purple-600 dark:text-purple-300">
                1
              </span>
              <div>
                <h3 className="mb-1.5 font-semibold text-foreground">
                  {t("contrib.devStep1Title")}
                </h3>
                <code className="block break-all rounded-lg bg-slate-950 px-3 py-2 font-mono text-xs text-slate-200">
                  git clone https://github.com/mcikalmerdeka/kka-resources
                </code>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-purple-500/10 text-sm font-semibold text-purple-600 dark:text-purple-300">
                2
              </span>
              <div>
                <h3 className="mb-1 font-semibold text-foreground">
                  {t("contrib.devStep2Title")}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {t("contrib.devStep2Desc")}
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-purple-500/10 text-sm font-semibold text-purple-600 dark:text-purple-300">
                3
              </span>
              <div>
                <h3 className="mb-1 font-semibold text-foreground">
                  {t("contrib.devStep3Title")}
                </h3>
                <p className="mb-2 text-sm text-muted-foreground">
                  {t("contrib.devStep3Desc")}
                </p>
                <a
                  href="https://github.com/mcikalmerdeka/kka-resources"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-purple-600 hover:underline dark:text-purple-300"
                >
                  {t("contrib.viewRepo")} ↗
                </a>
              </div>
            </div>
          </div>

          <p className="mt-6 border-t border-border pt-4 text-sm text-muted-foreground">
            {t("contrib.issuePrefix")}{" "}
            <a
              href="https://github.com/mcikalmerdeka/kka-resources/issues"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-purple-600 hover:underline dark:text-purple-300"
            >
              {t("contrib.issueLink")}
            </a>{" "}
            {t("contrib.issueSuffix")}
          </p>
        </section>
      </div>
    </PageWrapper>
  );
}
