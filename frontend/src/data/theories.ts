import {
  Binary,
  Bot,
  Brain,
  Briefcase,
  Copyright,
  Cpu,
  Eye,
  GraduationCap,
  Leaf,
  ListChecks,
  MapPin,
  MessageSquare,
  Network,
  PenLine,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Unlock,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import type { Localized } from "@/lib/i18n";
import {
  THEORY_CATEGORIES,
  theoryArticles,
  type TheoryArticle,
  type TheoryCategory,
} from "@/content/theories";

export type { TheoryArticle, TheoryCategory };

export interface TheoryMeta {
  slug: string;
  href: string;
  title: Localized;
  description: Localized;
  phases: string[];
  phaseLabel: string;
  category: TheoryCategory;
  icon: LucideIcon;
  accent: string;
  readMinutes: number;
}

export { THEORY_CATEGORIES };

const THEORY_ORDER = [
  "how-ai-is-trained",
  "environmental-concern",
  "ai-bias",
  "open-vs-closed",
  "social-media-algorithms",
  "ai-copyright",
  "ai-hallucinations",
  "nvidia-ai-revolution",
  "what-is-ai",
  "how-llms-work",
  "tokens-embeddings-context",
  "prompt-engineering-basics",
  "machine-learning-basics",
  "neural-networks",
  "ai-agents-tools-rag",
  "data-privacy",
  "deepfakes",
  "ai-future-of-work",
  "ai-in-indonesia",
  "ai-safety",
  "evaluating-ai-output",
] as const;

const THEORY_VISUALS: Record<
  string,
  { icon: LucideIcon; accent: string }
> = {
  "how-ai-is-trained": { icon: Brain, accent: "#4f46e5" },
  "environmental-concern": { icon: Leaf, accent: "#059669" },
  "ai-bias": { icon: Scale, accent: "#e11d48" },
  "open-vs-closed": { icon: Unlock, accent: "#0891b2" },
  "social-media-algorithms": { icon: Smartphone, accent: "#9333ea" },
  "ai-copyright": { icon: Copyright, accent: "#d97706" },
  "ai-hallucinations": { icon: Eye, accent: "#dc2626" },
  "nvidia-ai-revolution": { icon: Cpu, accent: "#16a34a" },
  "what-is-ai": { icon: Sparkles, accent: "#2563eb" },
  "how-llms-work": { icon: MessageSquare, accent: "#7c3aed" },
  "tokens-embeddings-context": { icon: Binary, accent: "#0284c7" },
  "prompt-engineering-basics": { icon: PenLine, accent: "#db2777" },
  "machine-learning-basics": { icon: GraduationCap, accent: "#65a30d" },
  "neural-networks": { icon: Network, accent: "#b45309" },
  "ai-agents-tools-rag": { icon: Bot, accent: "#0f766e" },
  "data-privacy": { icon: ShieldCheck, accent: "#0d9488" },
  deepfakes: { icon: Eye, accent: "#be123c" },
  "ai-future-of-work": { icon: Briefcase, accent: "#4338ca" },
  "ai-in-indonesia": { icon: MapPin, accent: "#ea580c" },
  "ai-safety": { icon: ShieldAlert, accent: "#475569" },
  "evaluating-ai-output": { icon: ListChecks, accent: "#15803d" },
};

function phaseLabel(phases: string[]): string {
  if (phases.length > 1) return `${phases[0]}–${phases[phases.length - 1]}`;
  return phases[0] ?? "";
}

function toMeta(article: TheoryArticle): TheoryMeta {
  const visual = THEORY_VISUALS[article.slug];
  return {
    slug: article.slug,
    href: `/theory/${article.slug}`,
    title: article.title,
    description: article.description,
    phases: article.phases,
    phaseLabel: phaseLabel(article.phases),
    category: article.category,
    icon: visual?.icon ?? Sparkles,
    accent: visual?.accent ?? "#4f46e5",
    readMinutes: article.readMinutes,
  };
}

export const theories: TheoryMeta[] = THEORY_ORDER.map((slug) =>
  toMeta(theoryArticles[slug])
).filter((item): item is TheoryMeta => Boolean(item));

export function getTheoryMeta(slug: string): TheoryMeta | undefined {
  return theories.find((theory) => theory.slug === slug);
}
