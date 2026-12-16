export interface GraphDataPoint {
  name: string;
  [key: string]: string | number;
}

export interface ParsedGraph {
  graphType: "bar" | "line" | "pie";
  graphTitle: string;
  dataKeys: string[];
  data: GraphDataPoint[];
}

export interface AnalysisResult {
  analysis: string;
  graph?: ParsedGraph;
}

function normaliseGraph(raw: unknown): ParsedGraph | null {
  if (!raw || typeof raw !== "object") return null;
  const candidate = raw as Record<string, unknown>;
  if (!Array.isArray(candidate.data) || candidate.data.length === 0) return null;

  const graphType =
    candidate.graphType === "line" || candidate.graphType === "pie"
      ? candidate.graphType
      : "bar";

  const data: GraphDataPoint[] = [];
  for (const row of candidate.data) {
    if (!row || typeof row !== "object") continue;
    const record = row as Record<string, unknown>;
    const name = String(record.name ?? record.label ?? record.category ?? "");
    if (!name) continue;
    const point: GraphDataPoint = { name };
    for (const [key, value] of Object.entries(record)) {
      if (key === "name" || key === "label" || key === "category") continue;
      if (typeof value === "number" || typeof value === "string") {
        point[key] = value;
      }
    }
    data.push(point);
  }
  if (data.length === 0) return null;

  let dataKeys = Array.isArray(candidate.dataKeys)
    ? candidate.dataKeys.map((key) => String(key))
    : [];
  if (dataKeys.length === 0) {
    dataKeys = Object.keys(data[0]).filter((key) => key !== "name");
  }
  dataKeys = dataKeys.filter((key) =>
    data.some((row) => typeof row[key] === "number")
  );
  if (dataKeys.length === 0) {
    dataKeys = Object.keys(data[0]).filter((key) => key !== "name");
  }

  return {
    graphType,
    graphTitle: String(candidate.graphTitle ?? candidate.title ?? ""),
    dataKeys,
    data,
  };
}

export function parseAnalysisResponse(content: string): AnalysisResult {
  const fencePattern = /```(?:json)?\s*([\s\S]*?)```/gi;
  let match: RegExpExecArray | null;

  while ((match = fencePattern.exec(content)) !== null) {
    try {
      const parsed = JSON.parse(match[1].trim());
      const graph = normaliseGraph(parsed);
      if (graph) {
        return {
          analysis: content.replace(match[0], "").trim(),
          graph,
        };
      }
    } catch {
      // Not valid JSON; try the next fence or the fallback below.
    }
  }

  const firstBrace = content.indexOf("{");
  const lastBrace = content.lastIndexOf("}");
  if (firstBrace >= 0 && lastBrace > firstBrace) {
    const candidate = content.slice(firstBrace, lastBrace + 1);
    try {
      const graph = normaliseGraph(JSON.parse(candidate));
      if (graph) {
        const remaining = (
          content.slice(0, firstBrace) + content.slice(lastBrace + 1)
        ).trim();
        return { analysis: remaining, graph };
      }
    } catch {
      // Fall back to plain text analysis without a chart.
    }
  }

  return { analysis: content.trim() };
}
