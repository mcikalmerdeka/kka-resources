"use client";

import { Bot } from "lucide-react";

import { ChatInterface } from "@/components/ChatInterface";
import { PageWrapper } from "@/components/PageWrapper";
import { ToolHowItWorks } from "@/components/tools/ToolHowItWorks";
import { getToolBySlug } from "@/data/tools";
import { useTranslation } from "@/lib/i18n";

export default function ChatbotPage() {
  const { t } = useTranslation();
  const tool = getToolBySlug("chatbot");

  return (
    <PageWrapper
      header={{
        title: t("chatbot.title"),
        icon: <Bot className="h-6 w-6" />,
        accent: tool?.accent,
      }}
    >
      <ChatInterface
        title={t("chatbot.title")}
        description={t("chatbot.description")}
        endpoint="elementary"
        initialMessage={t("chatbot.greeting")}
        useSearchDefault
        allowSearchToggle
        suggestions={[
          t("chatbot.suggestions.0"),
          t("chatbot.suggestions.1"),
          t("chatbot.suggestions.2"),
        ]}
      />
      {tool ? <ToolHowItWorks howItWorks={tool.howItWorks} /> : null}
    </PageWrapper>
  );
}
