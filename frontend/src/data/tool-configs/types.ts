import type { LucideIcon } from "lucide-react";

import type { Locale, Localized } from "@/lib/i18n";

export type ToolCategory =
  | "chat"
  | "writing"
  | "study"
  | "logic"
  | "data"
  | "ethics"
  | "creative";

export type ToolKind = "custom" | "prompt" | "chat" | "tokenizer";

export type FieldValue = string | number | boolean;
export type ToolValues = Record<string, FieldValue>;

export interface ToolFieldOption {
  value: string;
  label: Localized;
}

export interface ToolField {
  name: string;
  type: "text" | "textarea" | "select" | "slider" | "checkbox";
  label: Localized;
  placeholder?: Localized;
  options?: ToolFieldOption[];
  min?: number;
  max?: number;
  step?: number;
  required?: boolean;
  defaultValue?: FieldValue;
}

export interface ToolExample {
  label: Localized;
  values: ToolValues;
  /** Optional English-locale values when example text differs by language. */
  valuesEn?: ToolValues;
}

export interface ToolPromptConfig {
  fields: ToolField[];
  examples: ToolExample[];
  buildPrompt: (values: ToolValues, locale: Locale) => string;
  submitLabel: Localized;
  outputTitle: Localized;
  loadingLabel?: Localized;
  useSearchToggle?: boolean;
}

export interface ToolChatConfig {
  setupFields: ToolField[];
  buildSystemMessage: (values: ToolValues, locale: Locale) => string;
  initialMessage: (values: ToolValues, locale: Locale) => string;
  suggestions: Localized<string>[];
  useSearchToggle?: boolean;
}

export interface ToolMeta {
  slug: string;
  href: string;
  title: Localized;
  description: Localized;
  phases: string[];
  phaseLabel: string;
  category: ToolCategory;
  icon: LucideIcon;
  accent: string;
  kind: ToolKind;
  howItWorks: Localized;
  relatedTheorySlugs: string[];
  prompt?: ToolPromptConfig;
  chat?: ToolChatConfig;
}

export function str(values: ToolValues, key: string): string {
  return String(values[key] ?? "").trim();
}

export function num(values: ToolValues, key: string, fallback: number): number {
  const parsed = Number(values[key]);
  return Number.isFinite(parsed) ? parsed : fallback;
}

export function bool(values: ToolValues, key: string): boolean {
  return Boolean(values[key]);
}

export function languageInstruction(locale: Locale): string {
  return locale === "id"
    ? "Jawab sepenuhnya dalam Bahasa Indonesia."
    : "Respond entirely in English.";
}
