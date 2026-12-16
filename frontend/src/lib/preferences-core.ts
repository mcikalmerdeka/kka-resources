/** Pure preference parsing helpers shared by the React hooks and Node tests. */

export type Locale = "id" | "en";
export type Theme = "light" | "dark";
export const LOCALES = ["id", "en"] as const;

export const MODEL_ID = "gpt-6-luna";
export const MODEL_LABEL = "GPT-6 Luna";

export const THINKING_EFFORTS = [
  "none",
  "low",
  "medium",
  "high",
  "xhigh",
  "max",
] as const;
export type ThinkingEffort = (typeof THINKING_EFFORTS)[number];

export const DEFAULT_LOCALE: Locale = "id";
export const DEFAULT_THINKING_EFFORT: ThinkingEffort = "low";

export const STORAGE_KEYS = {
  locale: "kka-locale",
  theme: "kka-theme",
  effort: "kka-thinking-effort",
} as const;

export function parseStoredLocale(raw: string | null): Locale {
  return raw === "en" || raw === "id" ? raw : DEFAULT_LOCALE;
}

export function parseStoredEffort(raw: string | null): ThinkingEffort {
  return THINKING_EFFORTS.includes(raw as ThinkingEffort)
    ? (raw as ThinkingEffort)
    : DEFAULT_THINKING_EFFORT;
}

export function resolveTheme(
  stored: string | null,
  prefersDark: boolean
): Theme {
  if (stored === "dark" || stored === "light") return stored;
  return prefersDark ? "dark" : "light";
}
