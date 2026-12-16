import type { CSSProperties, ReactNode } from "react";

import { cn } from "@/lib/utils";

interface ToolWorkspaceProps {
  input: ReactNode;
  output: ReactNode;
  accent?: string;
  columns?: "equal" | "wide";
}

export function ToolWorkspace({
  input,
  output,
  accent = "#2563eb",
  columns = "equal",
}: ToolWorkspaceProps) {
  return (
    <div
      className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
      style={{ "--tool-accent": accent } as CSSProperties}
    >
      <div
        className={cn(
          "grid",
          columns === "wide" ? "lg:grid-cols-3" : "lg:grid-cols-2"
        )}
      >
        <div
          className={cn(
            "space-y-6 border-b border-border p-5 sm:p-6 lg:border-b-0 lg:border-r lg:p-8",
            columns === "wide" && "lg:col-span-1"
          )}
        >
          {input}
        </div>
        <div
          className={cn(
            "bg-muted/40 p-5 sm:p-6 lg:p-8",
            columns === "wide" && "lg:col-span-2"
          )}
        >
          {output}
        </div>
      </div>
    </div>
  );
}
