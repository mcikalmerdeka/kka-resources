"use client";

import { useSyncExternalStore } from "react";

import {
  DEFAULT_LOCALE,
  DEFAULT_THINKING_EFFORT,
  parseStoredEffort,
  parseStoredLocale,
  resolveTheme,
  STORAGE_KEYS,
  type Locale,
  type Theme,
  type ThinkingEffort,
} from "./preferences-core";

export * from "./preferences-core";

const CHANGE_EVENT = "kka-preference-change";

function safeGet(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSet(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage failures (private mode / disabled storage).
  }
}

function readLocale(): Locale {
  if (typeof window === "undefined") return DEFAULT_LOCALE;
  return parseStoredLocale(safeGet(STORAGE_KEYS.locale));
}

function readEffort(): ThinkingEffort {
  if (typeof window === "undefined") return DEFAULT_THINKING_EFFORT;
  return parseStoredEffort(safeGet(STORAGE_KEYS.effort));
}

function prefersDark(): boolean {
  try {
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  } catch {
    return false;
  }
}

function readTheme(): Theme {
  if (typeof window === "undefined") return "light";
  return resolveTheme(safeGet(STORAGE_KEYS.theme), prefersDark());
}

const serverLocale = (): Locale => DEFAULT_LOCALE;
const serverTheme = (): Theme => "light";
const serverEffort = (): ThinkingEffort => DEFAULT_THINKING_EFFORT;

function syncDocumentPreferences(): void {
  try {
    document.documentElement.classList.toggle("dark", readTheme() === "dark");
    document.documentElement.lang = readLocale();
  } catch {
    // Ignore DOM access failures during SSR or teardown.
  }
}

function subscribe(listener: () => void): () => void {
  const handleExternalChange = () => {
    syncDocumentPreferences();
    listener();
  };
  window.addEventListener(CHANGE_EVENT, listener);
  window.addEventListener("storage", handleExternalChange);
  let media: MediaQueryList | null = null;
  try {
    media = window.matchMedia("(prefers-color-scheme: dark)");
    media.addEventListener("change", handleExternalChange);
  } catch {
    media = null;
  }
  return () => {
    window.removeEventListener(CHANGE_EVENT, listener);
    window.removeEventListener("storage", handleExternalChange);
    media?.removeEventListener("change", handleExternalChange);
  };
}

function notify(): void {
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function setLocalePreference(locale: Locale): void {
  safeSet(STORAGE_KEYS.locale, locale);
  document.documentElement.lang = locale;
  notify();
}

export function setThemePreference(theme: Theme): void {
  safeSet(STORAGE_KEYS.theme, theme);
  document.documentElement.classList.toggle("dark", theme === "dark");
  notify();
}

export function setThinkingEffortPreference(effort: ThinkingEffort): void {
  safeSet(STORAGE_KEYS.effort, effort);
  notify();
}

export function useLocale() {
  const locale = useSyncExternalStore(subscribe, readLocale, serverLocale);
  return { locale, setLocale: setLocalePreference };
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, readTheme, serverTheme);
  return { theme, setTheme: setThemePreference };
}

export function useThinkingEffort() {
  const effort = useSyncExternalStore(subscribe, readEffort, serverEffort);
  return { effort, setEffort: setThinkingEffortPreference };
}
