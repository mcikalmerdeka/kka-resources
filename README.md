# KKA Lab — Koding dan Kecerdasan Artificial

Interactive AI education platform for the Indonesian **Koding dan Kecerdasan Artifisial (KKA)** curriculum, covering **Fase C–F** (Kelas 5 SD – Kelas 12 SMA/SMK).

**Web App:** https://kka-lab.xyz/

## Highlights

- **21 AI Tools** — chatbot, code explainer, data analysis, prompt playground, flashcard generator, fact-check detective, debate partner, token playground, and more.
- **21 AI Theory articles** — bilingual explainers on how AI works, ethics, privacy, deepfakes, safety, and Indonesia-specific context.
- **Bilingual (Bahasa Indonesia / English)** — toggle in the header; applies to UI, content, prompts, and AI replies.
- **Light / Dark mode** — toggle in the header; defaults to system preference and persists.
- **GPT-6 Luna via OpenAI Responses API** — fixed model with selectable **thinking effort**: `none`, `low`, `medium`, `high`, `xhigh`, `max`.
- **Tavily web search** — optional search via OpenAI Responses function calling (free-tier friendly; no paid OpenAI web search).
- **Privacy-first & safe** — stateless backend, `store: false` on every OpenAI request, API-key auth, rate limiting (10 requests/minute per IP), sanitized Markdown.
- **Data-driven** — searchable/filterable tool and theory directories; one shared workspace system for generic tools.

## Architecture

```
Next.js 16 frontend (React 19, Tailwind CSS v4, TypeScript)
  ├─ preferences (locale / theme / thinking effort) via localStorage + useSyncExternalStore
  ├─ 21 tools: 5 custom pages + dynamic generic prompt/chat/tokenizer tools
  ├─ 21 bilingual theory articles rendered from structured content data
  └─ /api/* rewrite → FastAPI backend
        │ X-API-Key header
        ▼
FastAPI backend (middleware: CORS → API key → rate limit)
  ├─ /chat, /chat/elementary, /chat/middle, /chat/highschool
  ├─ Responses API call → OpenAI gpt-6-luna (store: false, reasoning.effort)
  └─ optional Tavily web_search function-call loop
```

## Repository Structure

```
├── frontend/          # Next.js 16 web application (npm)
│   ├── src/app/       # pages: home, tools, theory, contributions
│   ├── src/components # Navigation, tools, theory, directories, shared UI
│   ├── src/content/   # 21 structured bilingual theory articles
│   ├── src/data/      # 21 tool metadata + configs, theory metadata
│   ├── src/lib/       # API client, i18n, preferences, parsers, token demo
│   └── tests/         # preference + content validation tests
├── backend/           # FastAPI service (uv)
│   ├── services/      # Responses API + Tavily loop
│   ├── prompts/       # bilingual level system prompts
│   ├── tools/         # BaseTool + TavilySearchTool
│   └── tests/         # pytest suite (mocked HTTP transport)
├── docs/              # teacher guide, troubleshooting, specs and plans
├── notebooks/         # optional Colab notebooks
├── others/            # curriculum reference PDFs (local, gitignored)
└── README.md
```

## Local Development

### Backend (Python 3.11+, uv)

```bash
cd backend
uv sync
cp .env.example .env   # set OPENAI_API_KEY, API_KEY, TAVILY_API_KEY
uv run uvicorn main:app --reload
```

Run tests:

```bash
cd backend
uv run pytest -q
```

### Frontend (Node.js 22+, npm)

```bash
cd frontend
npm install
cp .env.example .env.local   # set BACKEND_URL/NEXT_PUBLIC_API_URL and NEXT_PUBLIC_API_KEY
npm run dev
```

Open http://localhost:3000.

Scripts:

```bash
npm run lint
npm run typecheck
npm run test:prefs
npm run test:content
npm run build
```

## API Summary

All chat endpoints require `X-API-Key` and accept JSON:

```json
{
  "prompt": "Jelaskan fotosintesis untuk kelas 5",
  "reasoning_effort": "low",
  "language": "id",
  "use_search": false,
  "history": [],
  "max_tokens": 2000
}
```

Response:

```json
{
  "response": "Fotosintesis adalah ...",
  "model": "gpt-6-luna",
  "tokens_used": { "prompt": 42, "completion": 180, "total": 222, "reasoning": 30 }
}
```

| Endpoint | Description |
| --- | --- |
| `GET /` | Service info |
| `GET /health` | Configuration/health flags |
| `POST /chat` | General chat (optional custom `system_message`) |
| `POST /chat/elementary` | Fase C (Kelas 5–6 SD) |
| `POST /chat/middle` | Fase D (Kelas 7–9 SMP) |
| `POST /chat/highschool` | Fase E–F (Kelas 10–12 SMA/SMK) |

See [`backend/README.md`](backend/README.md) for full API details, error formats, and deployment.

## Curriculum Alignment

| Phase | Level | Example Tools |
| --- | --- | --- |
| C | Kelas 5–6 SD | Simple Chatbot, Story Generator, Animal Guessing Game, Concept Simplifier |
| D | Kelas 7–9 SMP | Code Explainer, Math Tutor, Quiz Generator, Grammar Coach, Debate Partner |
| E | Kelas 10 SMA/SMK | Data Analysis, Prompt Engineering Playground, Bias Analyzer, Interview Coach |
| F | Kelas 11–12 SMA/SMK | Data Analysis, Fact-Check Detective, Algorithm Planner, AI Theory deep dives |

Theory articles cover the six KKA elements: computational thinking, digital literacy, algorithms/programming, data analysis, AI literacy & ethics, and AI utilization/development.

## Documentation

- [Teacher Guide](docs/teacher_guide.md)
- [Troubleshooting](docs/troubleshooting.md)
- [Backend Docs](backend/README.md)
- [Frontend Docs](frontend/README.md)
- [Revamp Design Spec](docs/superpowers/specs/2026-12-16-revamp-design.md)

## Safety & Privacy

- No conversation storage; OpenAI requests use `store: false`; the backend is stateless.
- Rate limited (10 requests/minute/IP) with API-key auth.
- Prompts are curated for age-appropriate education; teachers should review AI outputs.
- Do not enter personal data into any AI tool.

## License

MIT — see [LICENSE](LICENSE).
