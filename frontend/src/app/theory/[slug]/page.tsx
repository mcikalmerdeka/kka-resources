import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { TheoryArticleView } from "@/components/theory/TheoryArticleView";
import { getTheoryBySlug, theorySlugs } from "@/content/theories";

export function generateStaticParams() {
  return theorySlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getTheoryBySlug(slug);
  if (!article) return { title: "Theory — KKA Lab" };
  return {
    title: `${article.title.id} — KKA Lab`,
    description: article.description.id,
  };
}

export default async function TheoryArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!getTheoryBySlug(slug)) notFound();
  return <TheoryArticleView key={slug} slug={slug} />;
}
