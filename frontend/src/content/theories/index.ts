import type { TheoryArticle, TheoryCategory } from "./types";

import aiAgentsToolsRag from "./ai-agents-tools-rag";
import aiBias from "./ai-bias";
import aiCopyright from "./ai-copyright";
import aiFutureOfWork from "./ai-future-of-work";
import aiHallucinations from "./ai-hallucinations";
import aiInIndonesia from "./ai-in-indonesia";
import aiSafety from "./ai-safety";
import dataPrivacy from "./data-privacy";
import deepfakes from "./deepfakes";
import environmentalConcern from "./environmental-concern";
import evaluatingAiOutput from "./evaluating-ai-output";
import howAiIsTrained from "./how-ai-is-trained";
import howLlmsWork from "./how-llms-work";
import machineLearningBasics from "./machine-learning-basics";
import neuralNetworks from "./neural-networks";
import nvidiaAiRevolution from "./nvidia-ai-revolution";
import openVsClosed from "./open-vs-closed";
import promptEngineeringBasics from "./prompt-engineering-basics";
import socialMediaAlgorithms from "./social-media-algorithms";
import tokensEmbeddingsContext from "./tokens-embeddings-context";
import whatIsAi from "./what-is-ai";

export type {
  ArticleBlock,
  ArticleSection,
  TheoryArticle,
  TheoryCategory,
} from "./types";

export const THEORY_CATEGORIES: TheoryCategory[] = [
  "fundamentals",
  "ethics",
  "society",
  "digital",
  "literacy",
];

export const theoryArticles: Record<string, TheoryArticle> = {
  "how-ai-is-trained": howAiIsTrained,
  "environmental-concern": environmentalConcern,
  "ai-bias": aiBias,
  "open-vs-closed": openVsClosed,
  "social-media-algorithms": socialMediaAlgorithms,
  "ai-copyright": aiCopyright,
  "ai-hallucinations": aiHallucinations,
  "nvidia-ai-revolution": nvidiaAiRevolution,
  "what-is-ai": whatIsAi,
  "how-llms-work": howLlmsWork,
  "tokens-embeddings-context": tokensEmbeddingsContext,
  "prompt-engineering-basics": promptEngineeringBasics,
  "machine-learning-basics": machineLearningBasics,
  "neural-networks": neuralNetworks,
  "ai-agents-tools-rag": aiAgentsToolsRag,
  "data-privacy": dataPrivacy,
  deepfakes,
  "ai-future-of-work": aiFutureOfWork,
  "ai-in-indonesia": aiInIndonesia,
  "ai-safety": aiSafety,
  "evaluating-ai-output": evaluatingAiOutput,
};

export const theorySlugs = Object.keys(theoryArticles);

export function getTheoryBySlug(slug: string): TheoryArticle | undefined {
  return theoryArticles[slug];
}
