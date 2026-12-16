/** Deterministic, illustrative token splitting for the Token Playground. */

export const TOKEN_PREFIXES = ["me", "pe", "ber", "di", "ke", "se", "un", "re"];
export const TOKEN_SUFFIXES = ["kan", "nya", "lah", "kah", "an", "ing", "ed", "tion", "ment", "ness"];
const WORD_CHUNK = 5;

function splitWord(word: string): string[] {
  if (word.length <= 7) return [word];

  const pieces: string[] = [];
  let rest = word;

  const lower = rest.toLowerCase();
  const prefix = TOKEN_PREFIXES.find(
    (candidate) =>
      lower.startsWith(candidate) && rest.length - candidate.length >= 4
  );
  if (prefix) {
    pieces.push(rest.slice(0, prefix.length));
    rest = rest.slice(prefix.length);
  }

  let tail = "";
  const lowerRest = rest.toLowerCase();
  const suffix = TOKEN_SUFFIXES.find(
    (candidate) =>
      lowerRest.endsWith(candidate) && rest.length - candidate.length >= 4
  );
  if (suffix) {
    tail = rest.slice(rest.length - suffix.length);
    rest = rest.slice(0, rest.length - suffix.length);
  }

  while (rest.length > WORD_CHUNK) {
    pieces.push(rest.slice(0, WORD_CHUNK));
    rest = rest.slice(WORD_CHUNK);
  }
  if (rest) pieces.push(rest);
  if (tail) pieces.push(tail);
  return pieces;
}

export function tokenizeApprox(text: string): string[] {
  if (!text) return [];
  const matches = text.match(/\s+|[A-Za-zÀ-ÿ0-9]+|[^\sA-Za-zÀ-ÿ0-9]/gu) ?? [];
  const pieces: string[] = [];

  for (const match of matches) {
    if (/^\s+$/u.test(match)) {
      const newlines = (match.match(/\n/g) ?? []).length;
      for (let i = 0; i < newlines; i += 1) pieces.push("\n");
      if (match.replace(/\n/g, "").length > 0) pieces.push(" ");
    } else if (/^[A-Za-zÀ-ÿ0-9]+$/u.test(match)) {
      pieces.push(...splitWord(match));
    } else {
      pieces.push(match);
    }
  }
  return pieces;
}

export interface TokenStats {
  pieces: string[];
  approxCount: number;
  characters: number;
  words: number;
  charsPerToken: string;
}

export function analyzeApproxTokens(text: string): TokenStats {
  const pieces = tokenizeApprox(text);
  const words = text.trim() ? (text.match(/[A-Za-zÀ-ÿ0-9]+/gu)?.length ?? 0) : 0;
  return {
    pieces,
    approxCount: pieces.length,
    characters: text.length,
    words,
    charsPerToken: pieces.length
      ? (text.length / pieces.length).toFixed(1)
      : "0",
  };
}
