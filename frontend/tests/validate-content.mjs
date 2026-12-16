import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { pathToFileURL } from "node:url";
import ts from "typescript";

const repo = process.cwd();
const dir = path.join(repo, "src/content/theories");
const validTools = new Set([
  "chatbot","story-generator","code-explainer","math-tutor","translator",
  "quiz-generator","animal-guessing","data-analysis","prompt-playground",
  "text-summarizer","essay-coach","concept-simplifier","grammar-coach",
  "debate-partner","fact-check-detective","bias-analyzer","sentiment-explorer",
  "algorithm-planner","flashcard-generator","interview-coach","token-playground",
]);
const categories = new Set(["fundamentals","ethics","society","digital","literacy"]);
const files = fs.readdirSync(dir).filter((f) => f.endsWith(".ts") && f !== "types.ts" && f !== "index.ts");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "kka-content-"));
let failures = 0;
let count = 0;

function checkLocalized(value, where) {
  if (!value || typeof value !== "object" || typeof value.id !== "string" || typeof value.en !== "string") {
    console.log("FAIL localized shape:", where);
    failures++;
    return;
  }
  if (!value.id.trim() || !value.en.trim()) {
    console.log("FAIL empty localized:", where);
    failures++;
  }
}

for (const file of files) {
  const source = fs.readFileSync(path.join(dir, file), "utf8");
  const js = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const outFile = path.join(tmp, file.replace(/\.ts$/, ".mjs"));
  fs.writeFileSync(outFile, js);
  const mod = await import(pathToFileURL(outFile).href);
  const article = mod.default;
  count += 1;
  const slug = file.replace(/\.ts$/, "");
  if (!article || article.slug !== slug) { console.log("FAIL slug:", file, article?.slug); failures++; continue; }
  checkLocalized(article.title, `${slug}.title`);
  checkLocalized(article.description, `${slug}.description`);
  if (!categories.has(article.category)) { console.log("FAIL category:", slug, article.category); failures++; }
  if (!Array.isArray(article.phases) || article.phases.length === 0) { console.log("FAIL phases:", slug); failures++; }
  if (typeof article.readMinutes !== "number" || article.readMinutes < 1) { console.log("FAIL readMinutes:", slug); failures++; }
  if (!Array.isArray(article.sections) || article.sections.length < 3) { console.log("FAIL sections:", slug); failures++; }
  for (const [si, section] of (article.sections ?? []).entries()) {
    if (!section.id || !/^[a-z0-9-]+$/.test(section.id)) { console.log("FAIL section id:", slug, si, section.id); failures++; }
    checkLocalized(section.title, `${slug}.sections[${si}].title`);
    if (!Array.isArray(section.blocks) || section.blocks.length === 0) { console.log("FAIL blocks:", slug, si); failures++; }
    for (const [bi, block] of (section.blocks ?? []).entries()) {
      const where = `${slug}.sections[${si}].blocks[${bi}]`;
      if (block.type === "paragraph" || block.type === "heading") checkLocalized(block.text, where + ".text");
      else if (block.type === "list") {
        if (!Array.isArray(block.items) || block.items.length === 0) { console.log("FAIL list items:", where); failures++; }
        block.items?.forEach((item, i) => checkLocalized(item, `${where}.items[${i}]`));
      } else if (block.type === "callout") {
        checkLocalized(block.text, where + ".text");
        if (block.title) checkLocalized(block.title, where + ".title");
      } else if (block.type === "example") {
        checkLocalized(block.text, where + ".text");
        if (block.title) checkLocalized(block.title, where + ".title");
      } else if (block.type === "table") {
        if (!Array.isArray(block.headers) || !Array.isArray(block.rows) || block.rows.length === 0) { console.log("FAIL table:", where); failures++; }
        block.headers?.forEach((h, i) => checkLocalized(h, `${where}.headers[${i}]`));
        block.rows?.forEach((row, ri) => row.forEach((cell, ci) => checkLocalized(cell, `${where}.rows[${ri}][${ci}]`)));
      } else { console.log("FAIL unknown block:", where, block.type); failures++; }
    }
  }
  if (!Array.isArray(article.takeaways) || article.takeaways.length < 3) { console.log("FAIL takeaways:", slug); failures++; }
  article.takeaways?.forEach((item, i) => checkLocalized(item, `${slug}.takeaways[${i}]`));
  if (!Array.isArray(article.discussion) || article.discussion.length < 2) { console.log("FAIL discussion:", slug); failures++; }
  article.discussion?.forEach((item, i) => checkLocalized(item, `${slug}.discussion[${i}]`));
  if (!Array.isArray(article.relatedToolSlugs) || article.relatedToolSlugs.length === 0) { console.log("FAIL relatedToolSlugs:", slug); failures++; }
  for (const toolSlug of article.relatedToolSlugs ?? []) {
    if (!validTools.has(toolSlug)) { console.log("FAIL invalid related tool:", slug, toolSlug); failures++; }
  }
}

fs.rmSync(tmp, { recursive: true, force: true });
console.log(`Checked ${count} articles, failures: ${failures}`);
if (count !== 21 || failures > 0) process.exit(1);
