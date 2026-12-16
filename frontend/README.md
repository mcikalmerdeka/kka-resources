# KKA Lab — Frontend (Next.js 16)

Interactive AI education web application for the Indonesian **Koding dan Kecerdasan Artifisial (KKA)** curriculum, Fase C–F.

## Features

- **21 AI Tools** and **21 AI Theory articles**
- **Bilingual**: Bahasa Indonesia / English toggle (persisted, covers UI, content, prompts, and AI responses)
- **Light / Dark mode** toggle (persisted, respects system preference by default, flash-free)
- **GPT-6 Luna** with selectable **thinking effort**: `none`, `low`, `medium`, `high`, `xhigh`, `max`
- **Tavily web search** toggle where supported (no paid OpenAI web search)
- Tool and theory directories with search, category, and phase filters
- Sanitized Markdown rendering, accessible controls, responsive layouts

## Requirements

- Node.js **22+** (Next.js 16 requires Node >= 20.9; Docker image uses `node:22-alpine`)
- npm
- Running backend (see `../backend/README.md`)

## Setup

```bash
cd frontend
npm install
cp .env.example .env.local
# edit .env.local with your backend URL and API key
npm run dev
```

Open http://localhost:3000.

### Environment variables

| Variable | Purpose |
| --- | --- |
| `BACKEND_URL` | Server-side rewrite target for `/api/*` (preferred in deployments). Falls back to `NEXT_PUBLIC_API_URL`, then the production Cloud Run URL. |
| `NEXT_PUBLIC_API_URL` | Public fallback backend URL used by the rewrite. |
| `NEXT_PUBLIC_API_KEY` | Sent as `X-API-Key` on API requests (must match backend `API_KEY`). |

## Scripts

```bash
npm run dev         # development server
npm run build       # production build
npm run start       # production server
npm run lint        # ESLint (0 errors/warnings baseline)
npm run typecheck   # tsc --noEmit
npm run test:prefs  # Node tests for preference parsing helpers
npm run test:content # Validates all 21 bilingual theory articles
```

## Structure

```
src/
├── app/
│   ├── page.tsx                  # landing page with tool/theory tabs
│   ├── tools/
│   │   ├── page.tsx              # searchable/filterable tool directory
│   │   ├── [slug]/page.tsx       # dynamic generic tools (prompt/chat/tokenizer)
│   │   ├── chatbot/              # dedicated tools
│   │   ├── code-explainer/
│   │   ├── translator/
│   │   ├── animal-guessing/
│   │   └── data-analysis/
│   ├── theory/
│   │   ├── page.tsx              # searchable/filterable theory directory
│   │   └── [slug]/page.tsx       # static article renderer
│   ├── contributions/page.tsx
│   ├── globals.css               # Tailwind v4 semantic tokens + dark mode
│   └── layout.tsx                # fonts, theme/locale pre-hydration script
├── components/                   # Navigation, PageWrapper, AiSettingsBar, ChatInterface,
│                                 # MarkdownRenderer, tools/, theory/, Directories/, ...
├── content/theories/             # 21 bilingual structured theory articles + types
├── data/
│   ├── tools.ts                  # 21 tool metadata + configs
│   ├── tool-configs/             # prompt/chat configs for generic tools
│   └── theories.ts               # theory metadata (icons, accents)
└── lib/
    ├── api.ts                    # typed axios client + error mapper
    ├── i18n.ts                   # Localized type, dictionary, translate hooks
    ├── preferences*.ts           # localStorage-backed locale/theme/effort stores
    ├── tokens.ts                 # illustrative tokenizer for Token Playground
    ├── data-analysis.ts          # robust analysis JSON parser
    ├── animal-game.ts            # animal game response parser
    └── utils.ts                  # cn helper
```

## Adding content

- **Generic prompt/chat tool**: add metadata in `src/data/tools.ts` and config in `src/data/tool-configs/`.
- **Custom tool**: add a static page under `src/app/tools/<slug>/page.tsx` and register metadata with `kind: "custom"`.
- **Theory article**: create `src/content/theories/<slug>.ts` implementing `TheoryArticle`, register it in `src/content/theories/index.ts`, and add visuals in `src/data/theories.ts`.

## Docker

`BACKEND_URL` and `NEXT_PUBLIC_API_KEY` are baked into the Next.js build, so pass them as build args:

```bash
docker build \
  --build-arg BACKEND_URL=https://your-backend.run.app \
  --build-arg NEXT_PUBLIC_API_KEY=your-api-key \
  -t kka-frontend .
docker run -p 3000:3000 kka-frontend
```
