export function parseGameResponse(content: string): {
  animal: string;
  clues: string[];
} {
  const lines = content.trim().split(/\r?\n/);
  let animal = "";
  const clues: string[] = [];

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;
    const animalMatch = line.match(/^(?:HEWAN|ANIMAL)\s*:\s*(.+)$/i);
    if (animalMatch) {
      animal = animalMatch[1].trim();
      continue;
    }
    const numbered = line.match(/^\d+[.)]\s*(.+)$/);
    if (numbered) {
      clues.push(numbered[1].trim());
      continue;
    }
    if (/^[-*]\s+/.test(line)) {
      clues.push(line.replace(/^[-*]\s+/, "").trim());
    }
  }
  return { animal, clues: clues.filter(Boolean) };
}
