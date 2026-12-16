"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  Bot,
  Loader2,
  Plus,
  RotateCcw,
  Search,
  Send,
  User,
} from "lucide-react";

import MarkdownRenderer from "@/components/MarkdownRenderer";
import {
  chatService,
  getChatErrorMessage,
  type ChatEndpoint,
  type ChatMessage,
  type HistoryMessage,
} from "@/lib/api";
import { useTranslation } from "@/lib/i18n";
import { useThinkingEffort } from "@/lib/preferences";
import { cn } from "@/lib/utils";

interface ChatInterfaceProps {
  title: string;
  description: string;
  endpoint?: ChatEndpoint;
  initialMessage?: string;
  systemMessage?: string;
  useSearchDefault?: boolean;
  allowSearchToggle?: boolean;
  suggestions?: string[];
}

type UIMessage = ChatMessage & {
  kind?: "intro";
  status?: "sent" | "failed";
};

export function ChatInterface({
  title,
  description,
  endpoint = "elementary",
  initialMessage,
  systemMessage,
  useSearchDefault = false,
  allowSearchToggle = true,
  suggestions = [],
}: ChatInterfaceProps) {
  const { locale, t } = useTranslation();
  const { effort } = useThinkingEffort();
  const [messages, setMessages] = useState<UIMessage[]>(() =>
    initialMessage
      ? [{ role: "assistant", content: initialMessage, kind: "intro" }]
      : []
  );
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [searchEnabled, setSearchEnabled] = useState(useSearchDefault);
  const [error, setError] = useState<string | null>(null);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const resizeTextarea = () => {
    const element = textareaRef.current;
    if (!element) return;
    element.style.height = "auto";
    element.style.height = `${Math.min(element.scrollHeight, 128)}px`;
  };

  const resetConversation = () => {
    if (isLoading) return;
    setMessages(
      initialMessage
        ? [{ role: "assistant", content: initialMessage, kind: "intro" }]
        : []
    );
    setError(null);
    setLastFailedPrompt(null);
    setInput("");
    if (textareaRef.current) textareaRef.current.style.height = "auto";
  };

  const sendPrompt = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || isLoading) return;

    const baseMessages = messages.filter((message) => message.status !== "failed");
    const history: HistoryMessage[] = baseMessages
      .filter(
        (message) =>
          message.kind !== "intro" &&
          (message.role === "user" || message.role === "assistant")
      )
      .map((message) => ({
        role: message.role as "user" | "assistant",
        content: message.content,
      }));

    setMessages([...baseMessages, { role: "user", content: text, status: "sent" }]);
    setInput("");
    if (textareaRef.current) textareaRef.current.style.height = "auto";
    setError(null);
    setLastFailedPrompt(null);
    setIsLoading(true);

    try {
      const response = await chatService.sendMessage(
        {
          prompt: text,
          history: history.length > 0 ? history : undefined,
          reasoning_effort: effort,
          language: locale,
          use_search: searchEnabled,
          system_message: systemMessage,
        },
        endpoint
      );
      setMessages((previous) => [
        ...previous,
        { role: "assistant", content: response.response },
      ]);
    } catch (err) {
      setError(getChatErrorMessage(err, locale));
      setLastFailedPrompt(text);
      setMessages((previous) => {
        const next = [...previous];
        for (let index = next.length - 1; index >= 0; index -= 1) {
          if (next[index].role === "user" && next[index].status !== "failed") {
            next[index] = { ...next[index], status: "failed" };
            break;
          }
        }
        return next;
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!input.trim()) {
      setError(t("chat.emptyInput"));
      return;
    }
    void sendPrompt(input);
  };

  const handleRetry = () => {
    if (!lastFailedPrompt || isLoading) return;
    void sendPrompt(lastFailedPrompt);
  };

  const showSuggestions = suggestions.length > 0 && messages.length <= 1;

  return (
    <div className="mx-auto flex h-[calc(100vh-18rem)] min-h-[520px] max-w-4xl flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-muted/40 px-4 py-3 sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Bot className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h2 className="truncate text-base font-semibold text-foreground">
              {title}
            </h2>
            <p className="truncate text-xs text-muted-foreground">{description}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {allowSearchToggle ? (
            <label
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted"
              title={t("chat.searchHint")}
            >
              <input
                type="checkbox"
                checked={searchEnabled}
                onChange={(event) => setSearchEnabled(event.target.checked)}
                className="h-3.5 w-3.5 rounded border-border accent-primary"
              />
              <Search className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
              {t("chat.searchToggle")}
            </label>
          ) : null}
          <button
            type="button"
            onClick={resetConversation}
            disabled={isLoading}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted disabled:opacity-50"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            {t("chat.newChat")}
          </button>
        </div>
      </div>

      {allowSearchToggle ? (
        <p className="border-b border-border px-4 py-2 text-[11px] text-muted-foreground sm:px-5">
          {t("chat.searchHint")}
        </p>
      ) : null}

      <div
        className="flex-1 space-y-4 overflow-y-auto bg-background/60 p-4 sm:p-5"
        aria-live="polite"
        aria-label={t("chat.introBadge")}
      >
        {messages.length === 0 ? (
          <div className="flex h-full min-h-48 flex-col items-center justify-center gap-3 text-center text-muted-foreground">
            <Bot className="h-10 w-10 opacity-30" aria-hidden="true" />
            <p className="max-w-md text-sm">{description}</p>
          </div>
        ) : null}

        {messages.map((message, index) => (
          <div
            key={`${index}-${message.role}`}
            className={cn(
              "flex max-w-[88%] gap-2.5 sm:max-w-[80%]",
              message.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
            )}
          >
            <div
              className={cn(
                "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-primary-foreground",
                message.role === "user" ? "bg-primary" : "bg-emerald-600"
              )}
              aria-hidden="true"
            >
              {message.role === "user" ? (
                <User className="h-4 w-4" />
              ) : (
                <Bot className="h-4 w-4" />
              )}
            </div>
            <div
              className={cn(
                "rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-sm",
                message.role === "user"
                  ? "rounded-tr-sm bg-primary text-primary-foreground"
                  : "rounded-tl-sm border border-border bg-card text-foreground",
                message.status === "failed" &&
                  "border-destructive/40 bg-destructive/10 text-destructive"
              )}
            >
              {message.role === "assistant" ? (
                <MarkdownRenderer content={message.content} />
              ) : (
                <span className="whitespace-pre-wrap">{message.content}</span>
              )}
            </div>
          </div>
        ))}

        {isLoading ? (
          <div className="mr-auto flex max-w-[80%] gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-primary-foreground">
              <Bot className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="flex items-center gap-2 rounded-2xl rounded-tl-sm border border-border bg-card px-4 py-2.5 text-sm text-muted-foreground shadow-sm">
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              {t("chat.thinking")}
            </div>
          </div>
        ) : null}

        {showSuggestions ? (
          <div className="space-y-2 pt-2">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {t("chat.suggestions")}
            </p>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => {
                    setInput(suggestion);
                    requestAnimationFrame(() => {
                      resizeTextarea();
                      textareaRef.current?.focus();
                    });
                  }}
                  className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        <div ref={messagesEndRef} />
      </div>

      {error ? (
        <div
          role="alert"
          className="flex flex-col gap-2 border-t border-destructive/20 bg-destructive/10 px-4 py-3 text-sm text-destructive sm:flex-row sm:items-center sm:justify-between sm:px-5"
        >
          <span className="flex items-start gap-2">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </span>
          {lastFailedPrompt ? (
            <button
              type="button"
              onClick={handleRetry}
              disabled={isLoading}
              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-destructive/30 bg-background px-3 py-1.5 text-xs font-semibold text-destructive transition-colors hover:bg-destructive/10 disabled:opacity-50"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              {t("chat.retry")}
            </button>
          ) : null}
        </div>
      ) : null}

      <form
        onSubmit={handleSubmit}
        className="flex items-end gap-2 border-t border-border bg-card p-3 sm:p-4"
      >
        <label htmlFor="chat-input" className="sr-only">
          {t("chat.placeholder")}
        </label>
        <textarea
          id="chat-input"
          ref={textareaRef}
          value={input}
          onChange={(event) => {
            setInput(event.target.value);
            const element = event.currentTarget;
            element.style.height = "auto";
            element.style.height = `${Math.min(element.scrollHeight, 128)}px`;
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              if (input.trim() && !isLoading) {
                void sendPrompt(input);
              }
            }
          }}
          placeholder={t("chat.placeholder")}
          rows={1}
          disabled={isLoading}
          className="max-h-32 min-h-11 flex-1 resize-none overflow-y-auto rounded-xl border border-border bg-background px-3 py-2.5 text-sm text-foreground shadow-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isLoading ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <Send className="h-4 w-4" aria-hidden="true" />
          )}
          <span className="hidden sm:inline">{t("chat.send")}</span>
        </button>
      </form>
    </div>
  );
}
