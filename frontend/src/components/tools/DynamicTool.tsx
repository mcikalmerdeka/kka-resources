"use client";

import { PageWrapper } from "@/components/PageWrapper";
import { ChatToolWorkspace } from "@/components/tools/ChatToolWorkspace";
import { PromptToolWorkspace } from "@/components/tools/PromptToolWorkspace";
import { TokenPlayground } from "@/components/tools/TokenPlayground";
import { ToolHowItWorks } from "@/components/tools/ToolHowItWorks";
import { getToolBySlug } from "@/data/tools";
import { pick, useTranslation, type TranslationKey } from "@/lib/i18n";

export function DynamicTool({ slug }: { slug: string }) {
  const tool = getToolBySlug(slug);
  const { locale, t } = useTranslation();

  if (!tool) return null;
  const Icon = tool.icon;
  const categoryKey = `toolCategory.${tool.category}` as TranslationKey;

  return (
    <PageWrapper
      header={{
        title: pick(tool.title, locale),
        description: t(categoryKey),
        icon: <Icon className="h-6 w-6" />,
        accent: tool.accent,
      }}
    >
      {tool.kind === "prompt" ? <PromptToolWorkspace slug={slug} /> : null}
      {tool.kind === "chat" ? <ChatToolWorkspace slug={slug} /> : null}
      {tool.kind === "tokenizer" ? <TokenPlayground /> : null}
      <ToolHowItWorks howItWorks={tool.howItWorks} />
    </PageWrapper>
  );
}
