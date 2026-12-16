import axios from "axios";

import { translate } from "@/lib/i18n";
import type { Locale, ThinkingEffort } from "@/lib/preferences-core";

// Use relative path to trigger the Next.js rewrite proxy.
const API_URL = "/api";
const API_KEY = process.env.NEXT_PUBLIC_API_KEY || "";

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
    "X-API-Key": API_KEY,
  },
});

export interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

export interface HistoryMessage {
  role: "user" | "assistant";
  content: string;
}

export type ChatEndpoint = "elementary" | "middle" | "highschool" | "";

export interface ChatRequest {
  prompt: string;
  history?: HistoryMessage[];
  reasoning_effort?: ThinkingEffort;
  language?: Locale;
  system_message?: string;
  use_search?: boolean;
  max_tokens?: number;
}

export interface ChatTokensUsed {
  prompt?: number;
  completion?: number;
  total?: number;
  reasoning?: number;
}

export interface ChatResponse {
  response: string;
  model: string;
  tokens_used?: ChatTokensUsed;
}

function getErrorDetail(error: unknown): string | null {
  if (!axios.isAxiosError(error)) return null;
  const data = error.response?.data as { detail?: unknown } | undefined;
  if (!data || typeof data.detail !== "string") return null;
  return data.detail;
}

export function getChatErrorMessage(error: unknown, locale: Locale): string {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status;
    const detail = getErrorDetail(error)?.toLowerCase() ?? "";

    if (!error.response) {
      return translate(locale, "errors.network");
    }
    if (status === 429) return translate(locale, "errors.rateLimit");
    if (status === 401 || status === 403) return translate(locale, "errors.auth");
    if (status === 404) return translate(locale, "errors.notFound");
    if (status === 408 || status === 504) return translate(locale, "errors.timeout");
    if (status === 422 || status === 400) return translate(locale, "errors.validation");
    if (
      detail.includes("output tokens") ||
      detail.includes("max_tokens") ||
      detail.includes("ran out of output")
    ) {
      return translate(locale, "errors.tokenBudget");
    }
    if (detail.includes("too many tool calls")) {
      return translate(locale, "errors.toolLimit");
    }
    if (status && status >= 500) return translate(locale, "errors.server");
  }
  return translate(locale, "errors.unknown");
}

export const chatService = {
  sendMessage: async (
    data: ChatRequest,
    endpoint: ChatEndpoint = ""
  ): Promise<ChatResponse> => {
    const path = endpoint ? `/chat/${endpoint}` : "/chat";
    const response = await api.post<ChatResponse>(path, data);
    return response.data;
  },
};
