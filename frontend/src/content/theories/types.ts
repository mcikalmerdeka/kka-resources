import type { Localized } from "@/lib/i18n";

export type TheoryCategory =
  | "fundamentals"
  | "ethics"
  | "society"
  | "digital"
  | "literacy";

export type ArticleBlock =
  | { type: "paragraph"; text: Localized }
  | { type: "heading"; text: Localized }
  | { type: "list"; items: Localized[]; ordered?: boolean }
  | {
      type: "callout";
      title?: Localized;
      text: Localized;
      tone?: "info" | "warning" | "tip";
    }
  | {
      type: "table";
      headers: Localized[];
      rows: Localized[][];
    }
  | { type: "example"; title?: Localized; text: Localized };

export interface ArticleSection {
  id: string;
  title: Localized;
  blocks: ArticleBlock[];
}

export interface TheoryArticle {
  slug: string;
  title: Localized;
  description: Localized;
  category: TheoryCategory;
  phases: string[];
  readMinutes: number;
  sections: ArticleSection[];
  takeaways: Localized[];
  discussion: Localized[];
  relatedToolSlugs: string[];
}
