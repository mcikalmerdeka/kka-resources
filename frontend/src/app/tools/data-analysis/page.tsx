"use client";

import { useRef, useState } from "react";
import { BarChart2, FileText, Info, Loader2, Upload } from "lucide-react";
import * as XLSX from "xlsx";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { PageWrapper } from "@/components/PageWrapper";
import MarkdownRenderer from "@/components/MarkdownRenderer";
import { ToolHowItWorks } from "@/components/tools/ToolHowItWorks";
import { getToolBySlug } from "@/data/tools";
import { chatService, getChatErrorMessage } from "@/lib/api";
import {
  parseAnalysisResponse,
  type AnalysisResult,
  type ParsedGraph,
} from "@/lib/data-analysis";
import { pick, useTranslation } from "@/lib/i18n";
import { useThinkingEffort } from "@/lib/preferences";

const CHART_COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
];

const EXAMPLE_STUDENT_DATA = `Nama,Matematika,Fisika,Kimia,Biologi
Budi,85,78,90,88
Siti,92,88,95,90
Agus,70,65,75,72
Dewi,88,90,85,89
Rudi,60,55,65,60`;

const EXAMPLE_SALES_DATA = `Bulan,Martabak Manis,Martabak Telur
Januari,120,90
Februari,135,95
Maret,150,110
April,140,105
Mei,160,120`;

export default function DataAnalysisPage() {
  const { locale, t } = useTranslation();
  const { effort } = useThinkingEffort();
  const tool = getToolBySlug("data-analysis");
  const [inputText, setInputText] = useState("");
  const [context, setContext] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setError(null);

    try {
      const lowerName = file.name.toLowerCase();
      if (lowerName.endsWith(".txt") || lowerName.endsWith(".csv")) {
        setInputText(await file.text());
      } else if (lowerName.endsWith(".xlsx") || lowerName.endsWith(".xls")) {
        const data = await file.arrayBuffer();
        const workbook = XLSX.read(data);
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        setInputText(XLSX.utils.sheet_to_csv(sheet));
      } else {
        setError(t("data.unsupportedFile"));
      }
    } catch {
      setError(t("data.readError"));
    } finally {
      event.target.value = "";
    }
  };

  const analyze = async () => {
    if (!inputText.trim()) {
      setError(t("data.inputRequired"));
      return;
    }
    if (isLoading) return;

    setIsLoading(true);
    setError(null);
    setResult(null);

    const responseLanguage = locale === "id" ? "Bahasa Indonesia" : "English";
    const systemPrompt =
      "You are a Data Analysis Assistant for high school students. " +
      "Analyze the provided data and generate insights. Your response MUST contain a JSON code block " +
      "followed by a detailed explanation in Markdown. Use this JSON format:\n" +
      '```json\n{"graphType":"bar"|"line"|"pie","graphTitle":"Title","dataKeys":["key1","key2"],' +
      '"data":[{"name":"Category1","key1":10,"key2":20}]}\n```\n' +
      "Every data row must include a 'name' field for the category axis and numeric values for each dataKey. " +
      `Write the explanation in ${responseLanguage}. Be accurate; if the data is too small or ambiguous, say so.`;

    const userPrompt =
      `Data:\n${inputText.trim()}\n\nContext:\n${context.trim() || "(none)"}\n\n` +
      "Analyze this data, provide a JSON graph specification for the most useful visualization, " +
      "and explain the key insights in Markdown. Choose a chart type that fits the data.";

    try {
      const response = await chatService.sendMessage(
        {
          prompt: userPrompt,
          system_message: systemPrompt,
          reasoning_effort: effort,
          language: locale,
        },
        "highschool"
      );
      setResult(parseAnalysisResponse(response.response));
    } catch (err) {
      setError(getChatErrorMessage(err, locale));
    } finally {
      setIsLoading(false);
    }
  };

  const renderGraph = (graph: ParsedGraph) => {
    const common = {
      data: graph.data,
      margin: { top: 20, right: 24, left: 4, bottom: 5 },
    };
    const axisTick = { fill: "var(--muted-foreground)", fontSize: 12 };
    const tooltipStyle = {
      backgroundColor: "var(--card)",
      border: "1px solid var(--border)",
      borderRadius: "0.75rem",
      color: "var(--card-foreground)",
    };

    if (graph.graphType === "pie") {
      const valueKey = graph.dataKeys[0] ?? "value";
      return (
        <ResponsiveContainer width="100%" height={360}>
          <PieChart>
            <Pie
              data={graph.data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }: { name?: string; percent?: number }) =>
                `${name ?? ""}: ${((percent ?? 0) * 100).toFixed(0)}%`
              }
              outerRadius={130}
              fill="var(--chart-1)"
              dataKey={valueKey}
            >
              {graph.data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={CHART_COLORS[index % CHART_COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip contentStyle={tooltipStyle} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      );
    }

    if (graph.graphType === "line") {
      return (
        <ResponsiveContainer width="100%" height={360}>
          <LineChart {...common}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="name" tick={axisTick} stroke="var(--border)" />
            <YAxis tick={axisTick} stroke="var(--border)" />
            <Tooltip contentStyle={tooltipStyle} />
            <Legend />
            {graph.dataKeys.map((key, index) => (
              <Line
                key={key}
                type="monotone"
                dataKey={key}
                stroke={CHART_COLORS[index % CHART_COLORS.length]}
                activeDot={{ r: 6 }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      );
    }

    return (
      <ResponsiveContainer width="100%" height={360}>
        <BarChart {...common}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
          <XAxis dataKey="name" tick={axisTick} stroke="var(--border)" />
          <YAxis tick={axisTick} stroke="var(--border)" />
          <Tooltip contentStyle={tooltipStyle} />
          <Legend />
          {graph.dataKeys.map((key, index) => (
            <Bar
              key={key}
              dataKey={key}
              fill={CHART_COLORS[index % CHART_COLORS.length]}
              radius={[6, 6, 0, 0]}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    );
  };

  return (
    <PageWrapper
      header={{
        title: pick(tool?.title ?? { id: "Analisis Data", en: "Data Analysis" }, locale),
        icon: <BarChart2 className="h-6 w-6" />,
        accent: tool?.accent,
      }}
    >
      <p className="mb-6 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
        {t("data.description")}
      </p>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-1">
          <div
            className="space-y-4 rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6"
            style={{ "--tool-accent": tool?.accent ?? "#0891b2" } as React.CSSProperties}
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <FileText className="h-4 w-4 text-primary" aria-hidden="true" />
                {t("data.inputTitle")}
              </h2>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-2.5 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/5"
              >
                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                {t("data.upload")}
              </button>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileUpload}
                accept=".txt,.csv,.xlsx,.xls"
                className="hidden"
                aria-label={t("data.upload")}
              />
            </div>

            <label htmlFor="data-input" className="sr-only">
              {t("data.inputTitle")}
            </label>
            <textarea
              id="data-input"
              value={inputText}
              onChange={(event) => setInputText(event.target.value)}
              placeholder={t("data.placeholder")}
              className="h-56 w-full resize-y rounded-xl border border-border bg-background p-3 font-mono text-xs text-foreground shadow-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setInputText(EXAMPLE_STUDENT_DATA)}
                className="rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/5"
              >
                {t("data.exampleStudent")}
              </button>
              <button
                type="button"
                onClick={() => setInputText(EXAMPLE_SALES_DATA)}
                className="rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/5"
              >
                {t("data.exampleSales")}
              </button>
            </div>
          </div>

          <div className="space-y-3 rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
            <label
              htmlFor="data-context"
              className="flex items-center gap-2 text-sm font-semibold text-foreground"
            >
              <Info className="h-4 w-4 text-primary" aria-hidden="true" />
              {t("data.contextTitle")}
            </label>
            <textarea
              id="data-context"
              value={context}
              onChange={(event) => setContext(event.target.value)}
              placeholder={t("data.contextPlaceholder")}
              className="h-28 w-full resize-y rounded-xl border border-border bg-background p-3 text-sm text-foreground shadow-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <button
            type="button"
            onClick={() => void analyze()}
            disabled={isLoading || !inputText.trim()}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-3.5 text-sm font-semibold text-white shadow-lg transition-all hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <BarChart2 className="h-4 w-4" aria-hidden="true" />
            )}
            {isLoading ? t("data.analyzing") : t("data.analyze")}
          </button>

          {error ? (
            <div
              role="alert"
              className="flex flex-col gap-3 rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive"
            >
              <span>{error}</span>
              {inputText.trim() ? (
                <button
                  type="button"
                  onClick={() => void analyze()}
                  disabled={isLoading}
                  className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-destructive/30 bg-background px-3 py-1.5 text-xs font-semibold text-destructive transition-colors hover:bg-destructive/10 disabled:opacity-50"
                >
                  {t("common.retry")}
                </button>
              ) : null}
            </div>
          ) : null}
        </div>

        <div className="space-y-5 lg:col-span-2">
          {isLoading ? (
            <div className="flex min-h-[360px] flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card p-8 text-muted-foreground shadow-sm">
              <Loader2 className="h-7 w-7 animate-spin text-primary" aria-hidden="true" />
              <span className="text-sm font-medium">{t("data.analyzing")}</span>
            </div>
          ) : result ? (
            <div className="space-y-5 animate-fade-in-up">
              {result.graph ? (
                <div className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
                  <h2 className="mb-4 text-lg font-semibold text-foreground">
                    {result.graph.graphTitle || t("data.visualizationTitle")}
                  </h2>
                  <div className="w-full overflow-hidden">
                    {renderGraph(result.graph)}
                  </div>
                </div>
              ) : null}

              <div className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-7">
                <h2 className="mb-4 text-lg font-semibold text-foreground">
                  {t("data.analysisTitle")}
                </h2>
                <MarkdownRenderer content={result.analysis} className="text-[15px]" />
              </div>
            </div>
          ) : (
            <div className="flex min-h-[360px] flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-border bg-muted/30 p-8 text-center text-muted-foreground">
              <BarChart2 className="h-12 w-12 opacity-30" aria-hidden="true" />
              <p className="text-base font-medium text-foreground">{t("data.ready")}</p>
              <p className="text-sm">{t("data.readyDesc")}</p>
            </div>
          )}
        </div>
      </div>

      {tool ? <ToolHowItWorks howItWorks={tool.howItWorks} /> : null}
    </PageWrapper>
  );
}
