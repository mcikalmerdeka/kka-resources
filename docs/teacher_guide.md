# Teacher Guide — KKA Lab

A practical guide for using KKA Lab in Indonesian classrooms (Fase C–F).

## Quick Start

1. Open https://kka-frontend.vercel.app/ (or your school's deployment).
2. Use the header controls to choose:
   - **ID / EN** — switch the whole app (including AI replies) between Bahasa Indonesia and English.
   - **Moon / Sun** — switch between light and dark mode.
3. On any tool page, use the **AI Settings** bar to pick **Thinking effort**:
   - `none` — fastest, best for simple recall.
   - `low` (default) — quick everyday reasoning.
   - `medium` — balanced quality and cost.
   - `high` / `xhigh` / `max` — deeper reasoning for hard problems (slower, uses more tokens).
4. The model is fixed to **GPT-6 Luna**. The **Simple Chatbot** and **Fact-Check Detective** include an optional **Tavily web search** toggle (uses free-tier search quota).

## Using the Catalog

- **AI Tools** (`/tools`) — 21 interactive tools with search, category filters, and phase filters.
- **AI Theory** (`/theory`) — 21 bilingual articles with key takeaways and discussion questions.
- Every tool and theory card in the directories shows its curriculum phase and category; theory article pages also show category, phase, and reading time. Use these to pick appropriate activities for your class.

### Suggested Tools by Phase

| Phase | Focus | Tools to Try |
| --- | --- | --- |
| C (Kelas 5–6 SD) | Exploration, creativity, basic AI concepts | Simple Chatbot, Story Generator, Animal Guessing Game, Concept Simplifier, Token Playground, Flashcard Generator |
| D (Kelas 7–9 SMP) | Critical thinking, coding basics, language | Code Explainer, Math Tutor, Translator, Quiz Generator, Concept Simplifier, Grammar Coach, Debate Partner, Fact-Check Detective, Sentiment Explorer, Algorithm Planner |
| E (Kelas 10 SMA/SMK) | Real-world application, data, media literacy | Simple Data Analysis, Prompt Engineering Playground, Text Summarizer, Essay Feedback Coach, Debate Partner, Bias Analyzer, Algorithm Planner, Flashcard Generator |
| F (Kelas 11–12 SMA/SMK) | Advanced reasoning, career readiness, ethics | Data Analysis, Essay Feedback Coach, Bias Analyzer, Fact-Check Detective, Interview Practice Coach, and advanced theory articles |

### Suggested Theory Sessions

- **Introductory:** What Is AI?, AI in Everyday Life & Indonesia, Prompt Engineering Basics.
- **How AI works:** How LLMs Work, Tokens/Embeddings/Context, Machine Learning Basics, Neural Networks & Deep Learning, AI Agents/Tools/RAG, How AI is Trained, NVIDIA & the AI Revolution.
- **Ethics & safety:** AI Bias & Fairness, Data Privacy, Deepfakes, AI Safety & Human Oversight, AI & Copyright, AI Hallucinations.
- **Society & literacy:** Evaluating AI Output checklist, AI & the Future of Work, Social Media Algorithms, Environmental Concern, Open vs Closed Source AI.

## Classroom Tips

- **Do** demonstrate a tool first, then let students experiment in pairs.
- **Do** ask students to verify AI answers using textbooks or trusted sources — use the Fact-Check Detective and the Evaluating AI Output article.
- **Do** discuss hallucinations, bias, privacy, and copyright openly.
- **Don't** let students submit AI-generated work as their own; use the Essay Feedback Coach to coach revision instead of writing the essay.
- **Don't** enter personal data (full names, addresses, phone numbers, passwords) into any tool.
- For higher thinking effort, remind students that responses may take longer.

## Classroom Management

- Rate limit: **10 requests per minute per IP** (shared across users behind the same school network). For class demos, use screen sharing or ask the maintainer about a dedicated deployment.
- No accounts and no conversation storage. Preferences (language/theme/effort) are stored only in each browser's local storage.
- If a tool shows an error (timeout, token budget, rate limit), wait a moment or lower the thinking effort.

## Troubleshooting

See [troubleshooting.md](troubleshooting.md) for common issues (401/403/429, timeout, Tavily quota, theme/language persistence, deployment env vars).

## Contributing

Teachers and students can share tool/theory ideas via the **Contribute** page.
