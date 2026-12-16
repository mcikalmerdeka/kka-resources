"use client";

import { useState } from "react";
import {
  AlertCircle,
  Gamepad2,
  Lightbulb,
  Loader2,
  RotateCcw,
  Trophy,
} from "lucide-react";

import { PageWrapper } from "@/components/PageWrapper";
import { ToolHowItWorks } from "@/components/tools/ToolHowItWorks";
import { getToolBySlug } from "@/data/tools";
import { chatService, getChatErrorMessage } from "@/lib/api";
import { parseGameResponse } from "@/lib/animal-game";
import { pick, useTranslation } from "@/lib/i18n";
import { useThinkingEffort } from "@/lib/preferences";
import { cn } from "@/lib/utils";

type Difficulty = "easy" | "medium";

interface GameState {
  animal: string;
  allClues: string[];
  shownClues: number;
  points: number;
  gameOver: boolean;
  difficulty: Difficulty;
  lastGuess?: string;
  isWin?: boolean;
}

const INITIAL_STATE: GameState = {
  animal: "",
  allClues: [],
  shownClues: 0,
  points: 100,
  gameOver: true,
  difficulty: "easy",
};

export default function AnimalGuessingPage() {
  const { locale, t } = useTranslation();
  const { effort } = useThinkingEffort();
  const tool = getToolBySlug("animal-guessing");
  const [gameState, setGameState] = useState<GameState>(INITIAL_STATE);
  const [guess, setGuess] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isClueLoading, setIsClueLoading] = useState(false);

  const languageInstruction =
    locale === "id"
      ? "Tulis petunjuk dalam Bahasa Indonesia."
      : "Write the clues in English.";

  const startGame = async () => {
    setIsLoading(true);
    setError(null);
    const endpoint = gameState.difficulty === "easy" ? "elementary" : "middle";
    const prompt =
      "Pick one random animal. Give 3 short clues about this animal.\n\n" +
      "Use exactly this format:\nHEWAN: [animal name]\n1. [first clue]\n2. [second clue]\n3. [third clue]\n\n" +
      `Choose a different animal each game. ${languageInstruction}`;

    try {
      const response = await chatService.sendMessage(
        {
          prompt,
          reasoning_effort: effort,
          language: locale,
        },
        endpoint
      );
      const parsed = parseGameResponse(response.response);
      if (!parsed.animal) {
        setError(t("animal.startFailed"));
        return;
      }
      setGameState({
        animal: parsed.animal.toLowerCase(),
        allClues: parsed.clues,
        shownClues: Math.min(3, parsed.clues.length),
        points: 100,
        gameOver: false,
        difficulty: gameState.difficulty,
      });
      setGuess("");
    } catch (err) {
      setError(getChatErrorMessage(err, locale));
    } finally {
      setIsLoading(false);
    }
  };

  const checkGuess = () => {
    if (gameState.gameOver || !guess.trim()) return;
    const guessClean = guess.toLowerCase().trim();
    const animalClean = gameState.animal.toLowerCase().trim();
    const isCorrect =
      guessClean === animalClean ||
      animalClean.includes(guessClean) ||
      guessClean.includes(animalClean);

    setGameState((previous) => ({
      ...previous,
      gameOver: true,
      isWin: isCorrect,
      lastGuess: guess.trim(),
    }));
  };

  const requestMoreClue = async () => {
    if (gameState.gameOver || isClueLoading) return;
    setIsClueLoading(true);
    setError(null);
    const endpoint = gameState.difficulty === "easy" ? "elementary" : "middle";

    try {
      if (gameState.shownClues >= gameState.allClues.length) {
        const existing = gameState.allClues
          .map((clue, index) => `${index + 1}. ${clue}`)
          .join("\n");
        const prompt =
          `A student is guessing this animal: ${gameState.animal}.\n` +
          `Clues already given:\n${existing}\n\n` +
          "Give ONE new, different, and interesting clue about this animal. " +
          `Reply with only the clue text, without numbering or extra words. ${languageInstruction}`;
        const response = await chatService.sendMessage(
          {
            prompt,
            reasoning_effort: effort,
            language: locale,
          },
          endpoint
        );
        const newClue = response.response.trim();
        setGameState((previous) => ({
          ...previous,
          points: Math.max(0, previous.points - 10),
          allClues: [...previous.allClues, newClue],
          shownClues: previous.shownClues + 1,
        }));
      } else {
        setGameState((previous) => ({
          ...previous,
          points: Math.max(0, previous.points - 10),
          shownClues: previous.shownClues + 1,
        }));
      }
    } catch (err) {
      setError(getChatErrorMessage(err, locale));
    } finally {
      setIsClueLoading(false);
    }
  };

  const resetToStart = () => {
    setGameState((previous) => ({
      ...INITIAL_STATE,
      difficulty: previous.difficulty,
    }));
    setGuess("");
    setError(null);
  };

  const showStartScreen = gameState.gameOver && gameState.isWin === undefined;

  return (
    <PageWrapper
      header={{
        title: pick(tool?.title ?? { id: "Tebak Hewan", en: "Animal Guessing" }, locale),
        icon: <Gamepad2 className="h-6 w-6" />,
        accent: tool?.accent,
      }}
    >
      <div
        className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
        style={{ "--tool-accent": tool?.accent ?? "#0d9488" } as React.CSSProperties}
      >
        <div className="p-5 sm:p-8">
          {error ? (
            <div
              role="alert"
              className="mb-5 flex flex-col gap-2 rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive sm:flex-row sm:items-center sm:justify-between"
            >
              <span className="flex items-start gap-2">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{error}</span>
              </span>
              <button
                type="button"
                onClick={() => {
                  if (showStartScreen) void startGame();
                  else void requestMoreClue();
                }}
                disabled={isLoading || isClueLoading}
                className="inline-flex w-fit shrink-0 items-center rounded-lg border border-destructive/30 bg-background px-3 py-1.5 text-xs font-semibold text-destructive transition-colors hover:bg-destructive/10 disabled:opacity-50"
              >
                {t("common.retry")}
              </button>
            </div>
          ) : null}

          {showStartScreen ? (
            <div className="mx-auto max-w-xl space-y-8 py-6 text-center">
              <div className="space-y-3">
                <h2 className="font-display text-3xl font-bold text-foreground">
                  {t("animal.ready")}
                </h2>
                <p className="text-muted-foreground">{t("animal.readyDesc")}</p>
              </div>

              <div className="flex flex-col items-center gap-4">
                <div className="flex flex-wrap justify-center gap-3">
                  {(
                    [
                      { value: "easy" as const, label: t("animal.easy") },
                      { value: "medium" as const, label: t("animal.medium") },
                    ] as const
                  ).map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() =>
                        setGameState((previous) => ({
                          ...previous,
                          difficulty: option.value,
                        }))
                      }
                      className={cn(
                        "rounded-xl border-2 px-5 py-3 text-sm font-medium transition-all",
                        gameState.difficulty === option.value
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border text-muted-foreground hover:border-primary/40"
                      )}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => void startGame()}
                  disabled={isLoading}
                  className="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-base font-bold text-white shadow-lg transition-all hover:opacity-90 disabled:opacity-50"
                  style={{ backgroundColor: tool?.accent ?? "#0d9488" }}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                      {t("animal.starting")}
                    </>
                  ) : (
                    <>
                      <Gamepad2 className="h-5 w-5" aria-hidden="true" />
                      {t("animal.start")}
                    </>
                  )}
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
              <div className="space-y-6 lg:col-span-2">
                <div className="rounded-2xl border border-border bg-muted/40 p-5 sm:p-6">
                  <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-foreground">
                    <Lightbulb className="h-5 w-5 text-warning" aria-hidden="true" />
                    {t("animal.clues")}
                  </h2>
                  <div className="space-y-3">
                    {gameState.allClues
                      .slice(0, gameState.shownClues)
                      .map((clue, index) => (
                        <div
                          key={index}
                          className="flex gap-3 rounded-xl bg-card p-3 text-sm shadow-sm"
                        >
                          <span className="font-bold" style={{ color: tool?.accent ?? "#0d9488" }}>
                            {index + 1}.
                          </span>
                          <span className="text-foreground">{clue}</span>
                        </div>
                      ))}
                  </div>
                </div>

                {gameState.gameOver && gameState.isWin !== undefined ? (
                  <div
                    className={cn(
                      "rounded-2xl border-2 p-6",
                      gameState.isWin
                        ? "border-emerald-500/40 bg-emerald-500/10"
                        : "border-destructive/40 bg-destructive/10"
                    )}
                  >
                    <div className="space-y-2 text-center">
                      <p className="text-lg font-bold text-foreground">
                        {gameState.isWin
                          ? t("animal.winTitle")
                          : t("animal.loseTitle")}
                      </p>
                      {gameState.isWin ? (
                        <>
                          <p className="text-sm text-muted-foreground">
                            {t("animal.winAnswer", {
                              animal: gameState.animal.toUpperCase(),
                            })}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {t("animal.winPoints", { points: gameState.points })}
                          </p>
                        </>
                      ) : (
                        <>
                          <p className="text-sm text-muted-foreground">
                            {t("animal.loseGuess", { guess: gameState.lastGuess ?? "" })}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {t("animal.loseAnswer", {
                              animal: gameState.animal.toUpperCase(),
                            })}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {t("animal.tryAgain")}
                          </p>
                        </>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={resetToStart}
                      className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      {t("animal.playAgain")}
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex gap-2">
                      <label htmlFor="animal-guess" className="sr-only">
                        {t("animal.guessPlaceholder")}
                      </label>
                      <input
                        id="animal-guess"
                        type="text"
                        value={guess}
                        onChange={(event) => setGuess(event.target.value)}
                        onKeyDown={(event) => {
                          if (event.key === "Enter") checkGuess();
                        }}
                        placeholder={t("animal.guessPlaceholder")}
                        className="flex-1 rounded-xl border border-border bg-background px-4 py-3 text-base text-foreground shadow-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                      />
                      <button
                        type="button"
                        onClick={checkGuess}
                        disabled={!guess.trim()}
                        className="rounded-xl px-6 py-3 font-bold text-white shadow-sm transition-all hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                        style={{ backgroundColor: tool?.accent ?? "#0d9488" }}
                      >
                        {t("animal.guess")}
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => void requestMoreClue()}
                      disabled={isClueLoading}
                      className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border px-4 py-3 text-sm font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:bg-primary/5 hover:text-primary disabled:opacity-60"
                    >
                      {isClueLoading ? (
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      ) : (
                        <Lightbulb className="h-4 w-4" aria-hidden="true" />
                      )}
                      {t("animal.moreClue")}
                    </button>
                  </div>
                )}
              </div>

              <div className="space-y-5">
                <div
                  className="rounded-2xl p-6 text-center text-white shadow-md"
                  style={{
                    background: `linear-gradient(135deg, ${tool?.accent ?? "#0d9488"}, #0891b2)`,
                  }}
                >
                  <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-white/80">
                    {t("animal.points")}
                  </div>
                  <div className="flex items-center justify-center gap-2 text-4xl font-bold">
                    <Trophy className="h-7 w-7 text-yellow-300" aria-hidden="true" />
                    {gameState.points}
                  </div>
                </div>

                <div className="rounded-2xl border border-border bg-muted/40 p-5">
                  <h3 className="mb-3 font-bold text-foreground">
                    {t("animal.howToPlay")}
                  </h3>
                  <ul className="space-y-2.5 text-sm text-muted-foreground">
                    {[
                      t("animal.rule1"),
                      t("animal.rule2"),
                      t("animal.rule3"),
                      t("animal.rule4"),
                    ].map((rule, index) => (
                      <li key={index} className="flex gap-2">
                        <span className="font-semibold text-foreground">{index + 1}.</span>
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      {tool ? <ToolHowItWorks howItWorks={tool.howItWorks} /> : null}
    </PageWrapper>
  );
}
