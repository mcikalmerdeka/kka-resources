import { notFound } from "next/navigation";

import { DynamicTool } from "@/components/tools/DynamicTool";
import { getToolBySlug, tools } from "@/data/tools";

export function generateStaticParams() {
  return tools
    .filter((tool) => tool.kind !== "custom")
    .map((tool) => ({ slug: tool.slug }));
}

export default async function DynamicToolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool || tool.kind === "custom") notFound();
  return <DynamicTool key={slug} slug={slug} />;
}
