# KKA Lab Revamp & Refactor — Design Specification

- **Date:** 2026-12-16
- **Status:** Draft for user review
- **Scope:** Full-stack revamp of the Koding dan Kecerdasan Artificial (KKA Lab) web application (`frontend/` + `backend/`)

---

## 1. Purpose & Summary

Revamp and refactor the existing KKA Lab application so that it:

1. Uses OpenAI's **Responses API** with the fixed `gpt-6-luna` model and a user-selectable **thinking effort** (`none`, `low`, `medium`, `high`, `xhigh`, `max`).
2. Preserves **Tavily** as the only web-search provider (free-tier quota; no paid OpenAI hosted web search), integrated through Responses API function calling.
3. Removes dead code, unused imports/dependencies, duplicated navigation/content, and fixes existing frontend/backend bugs and lint failures.
4. Expands the catalog to **21 AI Tools** and **21 AI Theory articles**, upgraded to a consistent, responsive, accessible UI with search/filter directories.
5. Adds two global, persisted user preferences:
   - **Language toggle:** English / Bahasa Indonesia (default Indonesian), covering UI, tool labels/prompts, theory content, and AI response language.
   - **Theme toggle:** Light / Dark (default follows system preference, then persists explicit choice).

Success means: all automated gates pass, every route works in both languages and both themes, all 21 tools and 21 theory articles are reachable and functional, thinking effort is selectable and actually sent to the backend, and Tavily search still works without using OpenAI web search.

---

## 2. Goals, Constraints & Non-Goals

### Goals

- Migrate backend LLM calls from Chat Completions to Responses API while keeping the existing endpoint paths and response field `response`.
- Expose a global thinking-effort control that persists and applies to every AI request (chat and single-shot tools).
- Keep Tavily search working through Responses API function calling at any thinking effort.
- Add English/Indonesian localization with a global toggle and AI response-language control.
- Add light/dark mode with no flash of wrong theme and full readability, including custom editor/chart/Markdown surfaces.
- Refactor/clean backend and frontend; bring lint, typecheck, build, and tests to green.
- Deliver 21 functional tools and 21 substantive theory articles aligned with the Indonesian KKA curriculum (Fase C–F).

### Constraints

- Preserve `X-API-Key` authentication and `POST /chat`, `/chat/elementary`, `/chat/middle`, `/chat/highschool`, `/`, `/health` endpoint paths.
- Keep the service stateless/privacy-first: set `store: false` on every OpenAI Responses request; do not store user conversations.
- Do not use OpenAI hosted `web_search` (paid); use Tavily only.
- Manage backend dependencies with `uv`; frontend dependencies with `npm`.
- Keep rate limit at 10 requests/minute per IP (existing behavior).
- Auth policy may change only in the two explicitly approved ways below:
  - Middleware returns proper JSON error responses (401/403/429/500) instead of letting exceptions escape to 500.
  - API key comparison uses `secrets.compare_digest`.
- No new accounts, database, or persistent user data.
- Default language: Indonesian (`id`). Default thinking effort: `low`.

### Non-Goals

- No redesign of the authentication model or API-key exposure strategy.
- No paid OpenAI web-search tool usage.
- No notebook content changes (notebooks are outside the web app; docs note API contract changes where relevant).
- No image/audio generation tools (model/backend do not support them in this scope).
- No teacher/admin analytics or student progress tracking.

---

## 3. Current-State Analysis (Evidence-Based)

### Backend findings

- `backend/models.py` has duplicated imports/docstring; `ChatRequest` exposes unvalidated `model`, `temperature`, `reasoning_effort` (plain `str`), and `history` (`List[Dict[str, str]]`).
- `backend/routers/chat.py` duplicates Chat Completions logic, blocks the async event loop on Tavily, lacks safe JSON/tool-error handling, returns bare `{"response": ...}` for level endpoints vs `ChatResponse` for `/chat/`, and forces effort to `none` whenever tools are present.
- `backend/middleware.py` raises `HTTPException` inside `BaseHTTPMiddleware.dispatch` (outside FastAPI exception handlers), which can surface as 500 instead of JSON 401/403/429; key comparison is not constant-time.
- `backend/prompts/prompts.py` only defines Indonesian level prompts; no language parameter.
- `backend/requirements.txt` includes unused `slowapi` and outdated pins; `backend/pyproject.toml` lacks actual FastAPI runtime dependencies and `tavily-python` (the existing `.venv` has fastapi 0.139.2, uvicorn 0.51.0, httpx 0.28.1, pydantic 2.13.4, and no tavily package).
- No backend tests exist.
- OpenAI official docs confirm: `gpt-6-luna` supports `reasoning.effort` = `none|low|medium|high|xhigh|max` (default `medium` when omitted); Responses API supports function calling at all effort levels and `store: false`; Chat Completions function calling only works at `none`.

### Frontend findings

- `npx tsc --noEmit` passes, but `npm run lint` reports 127 problems (118 errors, 9 warnings): unescaped quote/apostrophe JSX text across theory/contributions/translator pages, `react-hooks/set-state-in-effect` in `app/page.tsx` and `Navigation.tsx`, unused vars (`CheckCircle`, `Brain`, `Music`, `AlertTriangle`, `Cpu`, `languages`, `cn`, `Mail`), and `no-explicit-any` in data-analysis.
- Dead code/assets: `src/components/Icons.tsx` is unused; default Next SVGs in `public/` are unreferenced.
- Model is `gpt-6-luna` by default in backend, but the frontend has no effort selector and `ChatRequest` lacks `reasoning_effort`.
- `ChatInterface` always enables search for the chatbot, adds caught errors to message history as `role: 'system'` (then sends them to the API as history), lacks retry/new-chat/search toggle, and uses a single-line input.
- `code-explainer/page.tsx` has a broken Prism language map (`C++` → `c++`, `HTML/CSS` → `html/css` both fall back to JavaScript), an unused `languages` import, and a hidden required input hack.
- `data-analysis/page.tsx` uses `any`, renders AI Markdown via raw `ReactMarkdown` without `rehype-sanitize` (unlike shared `MarkdownRenderer`), and its JSON fence regex is fragile.
- `AnimalGuessingPage` silently swallows failed clue requests; `Translator` has a JSX quote lint bug.
- Navigation, Sidebar, Breadcrumbs, Footer, and home duplicate labels/icons/links; Footer omits 3 of 8 existing tools.
- `next.config.ts` hardcodes the production Cloud Run rewrite URL and ignores the documented `NEXT_PUBLIC_API_URL` env var.
- `frontend/Dockerfile` uses `node:18-alpine`, but Next.js 16 requires Node.js >= 20.9.
- `globals.css` forces `body { font-family: Arial }`, overriding loaded Geist/Playfair fonts; no dark mode tokens exist.
- `GlassDonut` depends on runtime download of an HDR file from Poly Haven; no reduced-motion handling.
- `frontend/README.md` is default create-next-app boilerplate.

### Curriculum grounding

Official KKA curriculum (Permendikdasmen 13/2025; six elements: computational thinking, digital literacy, algorithms/programming, data analysis, AI literacy & ethics, AI utilization/development) phases: C (Kelas 5–6 SD), D (Kelas 7–9 SMP), E (Kelas 10 SMA/SMK), F (Kelas 11–12 SMA/SMK). New catalog entries map to these phases and elements.

---

## 4. Architecture Overview

```
Browser (Next.js 16 / React 19 / Tailwind v4)
  ├─ Preferences via useSyncExternalStore (locale, theme, thinking effort)
  │    persisted in localStorage; theme/class applied pre-hydration by inline script
  ├─ Shared UI: Navigation (toggles), PageWrapper, AiSettingsBar, ToolWorkspace,
  │    OutputPanel, MarkdownRenderer, ChatInterface
  ├─ Data-driven catalogs:
  │    src/data/tools.ts (21 tool metadata + generic prompt/chat configs)
  │    src/content/theories/*.ts (21 structured bilingual articles)
  └─ API client (typed axios) → Next rewrite /api/*
          │  headers: X-API-Key; body: prompt, history, reasoning_effort, language, use_search
          ▼
FastAPI backend
  ├─ middleware: CORS → API-key auth (constant-time) → rate limit (10/min/IP), JSON errors
  ├─ routers/chat.py: 4 endpoints → shared chat service
  ├─ services/chat_service.py: Responses API + Tavily function-calling loop
  ├─ prompts/prompts.py: level prompts in id/en
  └─ tools: BaseTool + TavilySearchTool (Responses schema, async via thread)
          │  POST https://api.openai.com/v1/responses (store:false, reasoning.effort)
          │  POST Tavily search (only when model emits web_search function_call)
          ▼
OpenAI Responses API (gpt-6-luna) + Tavily API
```

---

## 5. Backend Design

### 5.1 Configuration — `backend/config.py` (new)

Constants:

- `MODEL_ID = "gpt-6-luna"` (fixed; not client-overridable)
- `ALLOWED_REASONING_EFFORTS = ("none", "low", "medium", "high", "xhigh", "max")`
- `DEFAULT_REASONING_EFFORT = "low"`
- `DEFAULT_MAX_OUTPUT_TOKENS = 2000`, `MAX_OUTPUT_TOKENS_LIMIT = 8000`
- `ALLOWED_LANGUAGES = ("id", "en")`, `DEFAULT_LANGUAGE = "id"`
- `OPENAI_RESPONSES_URL = "https://api.openai.com/v1/responses"`
- `HTTP_TIMEOUT_SECONDS = 60.0`
- `MAX_TOOL_ROUNDS = 5` (maximum tool execution rounds per request)

Environment access remains via `os.environ.get` (existing `.env` loading is done by deploy script; no new config dependency required).

### 5.2 Request/Response Models — `backend/models.py`

Remove duplicated imports/docstring. Pydantic v2:

- `HistoryMessage`: `role: Literal["user", "assistant"]`, `content: str` (min length 1).
- `ChatRequest`:
  - `prompt: str = Field(min_length=1)`
  - `max_tokens: int = Field(default=2000, ge=1, le=8000)` (mapped to `max_output_tokens`)
  - `reasoning_effort: Literal["none","low","medium","high","xhigh","max"] = "low"`
  - `language: Literal["id","en"] = "id"`
  - `system_message: Optional[str] = None`
  - `history: Optional[List[HistoryMessage]] = None`
  - `use_search: bool = False`
  - Removed: `model`, `temperature`. Pydantic's default `extra="ignore"` preserves backward compatibility for old payloads that still send those fields.
- `ChatResponse`:
  - `response: str`
  - `model: str` (always `"gpt-6-luna"`)
  - `tokens_used: Optional[dict]` with keys `prompt`, `completion`, `total`, `reasoning` (aggregated across tool rounds).

Invalid effort/language/max_tokens/history roles produce FastAPI 422 validation errors.

### 5.3 System Prompts — `backend/prompts/prompts.py`

- Restructure to `SYSTEM_PROMPTS: dict[str, dict[str, str]]` keyed by language (`"id"`, `"en"`) then level (`"elementary"`, `"middle"`, `"highschool"`).
- `get_system_prompt(level: str, language: str = "id") -> str` returns the localized prompt; raises `KeyError` on unknown level/language.
- Existing Indonesian pedagogy/persona content is preserved; English variants convey equivalent phase-appropriate teaching guidance and explicitly require English responses. Indonesian prompts explicitly require Indonesian responses.
- `backend/prompts/__init__.py` continues exporting `SYSTEM_PROMPTS`, `get_system_prompt`.

### 5.4 Tools — `backend/tools/base.py`, `backend/tools/search.py`

- `BaseTool`:
  - `definition(self) -> Dict[str, Any]` — Responses API function tool shape:
    ```json
    {
      "type": "function",
      "name": "web_search",
      "description": "...",
      "strict": true,
      "parameters": {
        "type": "object",
        "properties": {"query": {"type": "string", "description": "..."}},
        "required": ["query"],
        "additionalProperties": false
      }
    }
    ```
  - `async def execute(self, **kwargs) -> str`.
- `TavilySearchTool`:
  - Reads `TAVILY_API_KEY` at init; logs warning via `logger` (no `print`) if missing; keeps `client = None`.
  - `execute(query: str)`: if no client, returns a clear error string telling the model/user search is not configured. Otherwise runs `TavilyClient.search(query=query, search_depth="basic", max_results=3)` via `asyncio.to_thread`, formats results as `Title / URL / Content` blocks, returns `"No results found."` if empty, catches exceptions and returns `Error performing search: ...`.
  - No OpenAI web_search tool is ever sent.

### 5.5 Chat Service — `backend/services/chat_service.py` (new)

`async def run_chat(request: ChatRequest, *, system_prompt: Optional[str] = None) -> ChatResponse`

Behavior:

1. Read `OPENAI_API_KEY`; if missing raise `HTTPException(500, "OpenAI API key not configured")`.
2. Build `input` items:
   - history messages (`role`, `content`) if provided
   - final `{"role": "user", "content": request.prompt}`
3. `instructions` = explicit `system_prompt` argument if provided, else `request.system_message` if provided, else omitted.
4. Build base payload:
   ```json
   {
     "model": "gpt-6-luna",
     "input": [...],
     "reasoning": {"effort": "<request.reasoning_effort>"},
     "max_output_tokens": <request.max_tokens>,
     "store": false
   }
   ```
   Include `"instructions"` only when non-empty.
   Do not send `temperature`.
5. If `request.use_search`: include `tools=[TavilySearchTool().definition()]`, `tool_choice="auto"`. Instantiate tool for execution too.
6. Loop (initial call + up to `MAX_TOOL_ROUNDS` tool rounds):
   - `POST /v1/responses` with `httpx.AsyncClient(timeout=60.0)` and auth/JSON headers.
   - Non-200 response: log status/body; parse OpenAI `error.message` when present; raise `HTTPException(status_code=response.status_code, detail=...)` with sanitized message (keep upstream status only for 4xx; map unexpected 5xx to 502 with generic detail).
   - Parse JSON. Accumulate usage: add `usage.input_tokens` → prompt, `usage.output_tokens` → completion, `usage.total_tokens` → total, `usage.output_tokens_details.reasoning_tokens` (default 0) → reasoning.
   - Append **all** `data["output"]` items to `input` (required to preserve reasoning items for follow-up).
   - Collect `function_call` items from `data["output"]`.
   - If no function calls: extract final assistant text by iterating `output` items of `type == "message"` → `content` items of `type == "output_text"` → `text`, concatenated. Break loop.
   - If function calls exist:
     - If tool round limit reached: raise `HTTPException(502, "Model requested too many tool calls. Please try again.")`.
     - For each function call: parse `arguments` JSON defensively; if tool name known (`web_search`) and args has `query`, `await tool.execute(**args)`; on parse error/unknown tool, use error string output instead of crashing; append `{"type": "function_call_output", "call_id": call["call_id"], "output": result}` to `input`. Keep same `reasoning.effort` on every round.
     - Continue loop.
7. After loop: if final response `status == "incomplete"`:
   - If extracted text is non-empty, return it.
   - If text is empty and `incomplete_details.reason == "max_output_tokens"`, raise `HTTPException(502, "The model ran out of output tokens while thinking. Try a lower thinking effort or a larger max_tokens value.")`.
   - Otherwise raise `HTTPException(502, "The model response was incomplete. Please try again.")`.
8. If final text empty: raise `HTTPException(502, "The model returned an empty response.")`.
9. Error mapping:
   - `httpx.TimeoutException` → `HTTPException(504, "The AI service timed out. Please try again or lower the thinking effort.")`
   - `httpx.HTTPError` / network errors → `HTTPException(502, "Could not reach the AI service. Please try again.")`
   - Already-raised `HTTPException` re-raised.
10. Return `ChatResponse(response=text, model=MODEL_ID, tokens_used={...})`.

### 5.6 Router — `backend/routers/chat.py`

- Define `router = APIRouter(prefix="/chat", tags=["chat"], ...)`.
- `@router.post("", response_model=ChatResponse)` for canonical `/chat` (no trailing-slash redirect). Optionally keep `@router.post("/")` hidden alias? No — canonical `/chat` only; FastAPI docs update accordingly. Frontend calls `/chat` when no level.
- Shared helper `resolve_level_prompt(level, request)`:
  - System prompt = `request.system_message` if provided else `get_system_prompt(level, request.language)`.
  - Does not override `reasoning_effort`, `max_tokens`, `language`, or `use_search`. Model is fixed in service.
- Endpoints:
  - `POST /chat` — general chat, uses request's system_message (if any).
  - `POST /chat/elementary` — level `"elementary"`, `response_model=ChatResponse`.
  - `POST /chat/middle` — level `"middle"`, `response_model=ChatResponse`.
  - `POST /chat/highschool` — level `"highschool"`, `response_model=ChatResponse`.
- All call `await run_chat(request, system_prompt=...)` and return the full `ChatResponse` (superset of old `{"response": ...}`, backward compatible).

### 5.7 App, Middleware, Logging — `backend/main.py`, `backend/middleware.py`

- `main.py`:
  - Import `CORSMiddleware` at top; keep `allow_origins=["*"]`, `allow_credentials=True` (unchanged policy), middleware ordering comment preserved.
  - Root `/` lists `/chat`, `/chat/elementary`, `/chat/middle`, `/chat/highschool`, version.
  - `/health` returns `status`, `openai_configured`, `api_key_configured`, `tavily_configured` (bool), `model: "gpt-6-luna"`.
  - Keep app title/description/version.
- `middleware.py`:
  - Replace `raise HTTPException(...)` inside `dispatch` with immediate `JSONResponse(status_code=..., content={"detail": ...})` for:
    - missing API_KEY config → 500
    - missing X-API-Key → 401
    - invalid key → 403
    - rate limit exceeded → 429 (adds `Retry-After: 60` header)
  - Use `secrets.compare_digest(api_key, self.api_key)` (encoded to bytes or str compatible).
  - Excluded paths unchanged: `/`, `/health`, `/docs`, `/redoc`, `/openapi.json`.
  - Keep 10/min per IP sliding window; clean old timestamps on each request.
  - Request logging preserved (path, method, status, duration) via `logger`; log invalid key with IP.
- `logger.py` unchanged except ensure no duplicate handlers if imported multiple times (guard with `if not logger.handlers`). Keep stdout + `app.log` file handler.

### 5.8 Dependencies & Deployment

- `backend/pyproject.toml`: declare runtime deps using `uv add`:
  - `fastapi`, `uvicorn[standard]`, `httpx`, `pydantic`, `tavily-python`
  - dev group: `pytest`, `pytest-asyncio` (via `uv add --dev`)
  - requires-python `>=3.11`
- Run `uv sync` to regenerate `backend/uv.lock`; verify `uv run pytest` works.
- `backend/requirements.txt`: aligned pinned runtime versions matching the uv-resolved environment (used by Dockerfile), no `slowapi`.
- `backend/deploy.ps1`: keep existing env vars (OPENAI_API_KEY, API_KEY, TAVILY_API_KEY) and document recommended `--timeout 60`.
- Docs (`backend/README.md`, root `README.md`, `docs/troubleshooting.md`) updated to describe Responses API, `gpt-6-luna`, effort levels, `language`, Tavily function calling, `store:false`, JSON middleware errors, and new response shape (`tokens_used` includes `reasoning`). Remove obsolete Chat Completions limitations/`temperature` instructions.

---

## 6. Frontend Design

### 6.1 Dependencies, Tooling & Config

- Use `npm` for any frontend dependency changes. No new runtime libraries required (icons from existing `lucide-react`; token playground is hand-written client logic). Move `@types/three` from `dependencies` to `devDependencies` via npm.
- `package.json` scripts: keep `dev`, `build`, `start`, `lint`; add `"typecheck": "tsc --noEmit"`.
- `next.config.ts`: compute backend destination:
  ```ts
  const backendUrl = process.env.BACKEND_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "https://llm-proxy-364886298866.us-central1.run.app";
  ```
  Rewrite `/api/:path*` → `${backendUrl.replace(/\/$/, "")}/:path*`.
- `frontend/.env.example`: document `NEXT_PUBLIC_API_URL` (and optional server-side `BACKEND_URL`), `NEXT_PUBLIC_API_KEY`; keep existing key handling (no auth changes).
- `frontend/Dockerfile`: `node:22-alpine` base for all stages.
- Delete unused `frontend/public/{next,vercel,globe,window,file}.svg` (verify no references) and `src/components/Icons.tsx`.
- Rewrite `frontend/README.md` with real setup/env/scripts/structure documentation.
- ESLint: do not disable rules. Fix all errors/warnings to zero.

### 6.2 Preferences Store & Localization

#### `src/lib/preferences.ts` (new)

Small external stores using `useSyncExternalStore` (no provider needed, hydration-safe):

- `locale` (`"id" | "en"`, default `"id"`, localStorage key `kka-locale`). Setter updates localStorage, `<html lang>`, and notifies listeners. Reading on client falls back to localStorage then default; server snapshot `"id"`.
- `theme` (`"light" | "dark"`, localStorage key `kka-theme`; initial preference: stored value, else `window.matchMedia("(prefers-color-scheme: dark)")`). Setter updates `<html class="dark">`, localStorage, notifies. Server snapshot `"light"`.
- `thinkingEffort` (`"none" | "low" | "medium" | "high" | "xhigh" | "max"`, default `"low"`, localStorage key `kka-thinking-effort`). Validate stored value; ignore invalid.
- Hooks exported: `useLocale()`, `useTheme()`, `useThinkingEffort()` returning value + setter. Also export constants `REASONING_EFFORT_OPTIONS` (value, localized label, localized description) and `MODEL_LABEL = "GPT-6 Luna"`, `MODEL_ID = "gpt-6-luna"`.

Inline blocking script in `layout.tsx` `<head>` (before body render) reads `kka-theme` (or matchMedia) and adds/removes `dark` on `<html>`, sets `lang` from `kka-locale`, and sets `suppressHydrationWarning` on `<html>`.

#### `src/lib/i18n.ts` (new)

- `type Locale = "id" | "en"`.
- `type Localized<T = string> = { id: T; en: T }`.
- `localize(value: Localized<T>, locale: Locale): T`.
- `dictionary`: nested/flat keys for all UI chrome (nav, buttons, labels, placeholders, errors, empty states, settings, footer, home hero, directories, contributions, metadata labels, effort option labels/descriptions).
- `useTranslation()` returns `{ locale, setLocale, t(key, params?) }`; `t` does simple string interpolation `{name}`. Missing keys fall back to key and are typed via `keyof typeof dictionary` for compile-time safety.

### 6.3 Design System & Theming — `src/app/globals.css`

- Tailwind v4 `@import "tailwindcss"; @plugin "@tailwindcss/typography";`.
- `@custom-variant dark (&:where(.dark, .dark *));`.
- Semantic CSS variables in `:root` (light) and `.dark` (dark): background, foreground, card, card-foreground, muted, muted-foreground, border, input, ring, primary, primary-foreground, secondary, secondary-foreground, accent, accent-foreground, destructive, destructive-foreground, success, warning, plus chart colors (`chart-1`..`chart-5`).
- Map tokens via `@theme inline` to `--color-*` utilities so classes like `bg-background`, `text-foreground`, `bg-card`, `text-muted-foreground`, `border-border`, `bg-muted`, `text-primary`, `ring-ring` work app-wide and adapt automatically to dark mode.
- Fix fonts: body uses `var(--font-geist-sans)`, mono uses `var(--font-geist-mono)`; add `.font-display { font-family: var(--font-playfair); }` utility for hero/section display headings.
- Global focus-visible ring styles, selection color, smooth scrollbar, `@media (prefers-reduced-motion: reduce)` disabling animations/transitions, `animate-fade-in` utility if needed (keep existing `animate-in` classes working or replace with defined keyframes).
- Keep Tailwind arbitrary values used by existing markup compatible or migrate those elements to tokens.

### 6.4 Shared Components

- `src/components/Navigation.tsx` (client):
  - Derived from catalog metadata (`tools`, `theories`) grouped by category; desktop top links Home / AI Tools / AI Theory / Contribute. Tools/Theory dropdown panels are scrollable/grouped mega-menus (not a 21-row ungrouped list), with “View all” link and accessible keyboard/click handling (`aria-expanded`, Escape/click-outside close; no setState in effect — close handlers on link click).
  - Header right controls: `LanguageToggle` (ID/EN segmented pill, aria-label), `ThemeToggle` (Sun/Moon icon button, aria-label, tooltip), mobile menu button. Mobile menu includes nav groups + both toggles.
  - Fix mobile menu route-close via link onClick handlers instead of pathname effect; fix `setState` in scroll listener is in event callback (allowed).
- `src/components/LanguageToggle.tsx`, `src/components/ThemeToggle.tsx` (new, client, accessible, use preferences hooks).
- `src/components/PageWrapper.tsx`:
  - Uses semantic tokens, display font for title, localized breadcrumbs.
  - Renders `AiSettingsBar` when `pathname.startsWith("/tools")` (all tool pages including dynamic tools).
  - Header: title/description/icon/accent passed by pages (localized); keep optional `showSidebar`, `showBreadcrumbs`, `header.color` compatibility.
- `src/components/AiSettingsBar.tsx` (new):
  - Displays model pill (“GPT-6 Luna” with a Sparkles/Cpu icon), thinking-effort select/segmented control with localized options and descriptions, helper note about higher effort = more time/tokens/cost.
  - Uses `useThinkingEffort`; accessible label; responsive (stacks/wraps on mobile).
- `src/components/ChatInterface.tsx` (upgraded):
  - Props: `title`, `description`, `endpoint` (`'elementary'|'middle'|'highschool'|''`), `initialMessage`, `systemMessage?`, `useSearchDefault?`, `allowSearchToggle?` (default true), `suggestions?` (localized strings), `compactHeader?`.
  - UI messages use `UIMessage = ChatMessage & { kind?: "intro" | "error" }`. Initial greeting is tagged `kind: "intro"` and error placeholders are tagged `kind: "error"`; API history is built only from `user`/`assistant` messages without those kinds.
  - Sends `reasoning_effort` from `useThinkingEffort`, `language` from `useLocale`, `use_search` from toggle, and filtered `history`.
  - Header shows title/description + controls: web search toggle (localized label + note about Tavily quota when on), “New chat” button (resets messages to initial message), model/effort handled by PageWrapper bar (for chatbot custom page still PageWrapper renders it).
  - Input: textarea with auto-grow (rows 1–4), Enter sends, Shift+Enter newline; send button disabled when empty/loading; proper labels; messages area `aria-live="polite"`.
  - Empty/starter suggestions after greeting: clickable chips that fill the input with the suggestion and focus it.
  - Loading indicator localized (“Thinking…” / “Berpikir…”).
  - Errors: inline error banner with localized `getChatErrorMessage` and “Retry” button that re-sends last failed user prompt without duplicating the user message; failed attempt not added to API history.
  - Assistant messages rendered with shared `MarkdownRenderer`.
- `src/components/MarkdownRenderer.tsx`: keep sanitized markdown (`remarkGfm`, `rehypeRaw`, `rehypeSanitize`), restyle elements with semantic tokens/dark mode; accept `className`; code blocks readable in dark; links safe `target=_blank rel=noopener noreferrer`.
- `src/components/tools/` (new shared primitives):
  - `ToolWorkspace.tsx`: card frame + two-column responsive layout (`input` + `output` slots) using semantic tokens; optional accent CSS variable.
  - `OutputPanel.tsx`: localized empty state (icon + text), loading state (spinner + message), error state (message + retry button), and rendered Markdown result; accepts `title`, `icon`, `content`, `isLoading`, `error`, `onRetry`, `emptyHint`.
  - `Field.tsx` shared label/input/select/textarea/checkbox/slider styling primitives for config-driven tools, with dark + focus styles.
  - `ExampleList.tsx`: localized “Examples” list buttons.
  - `ToolHeader`/PageWrapper header handles titles; remove duplicate inner title cards from all tool pages.
- `src/components/Sidebar.tsx`: derive items from tool/theory metadata grouped by category; localized labels; semantic tokens/dark; active state; mobile overlay; uses `locale`.
- `src/components/Breadcrumbs.tsx`: labels derived from catalog metadata (`title`) and localized section names (`nav.tools`/`nav.theory`/`nav.contribute`); remove unused `cn`.
- `src/components/Footer.tsx`: derived from catalog metadata (grouped links, includes all tools/theories via scrollable columns or category links); remove unused `Mail`; localized tagline/columns/copyright; semantic tokens/dark.
- `src/components/GlassDonut.tsx`: replace runtime Poly Haven HDR fetch with `RoomEnvironment` + `PMREMGenerator`; transparent renderer background (alpha) or theme-aware CSS glow; respect `prefers-reduced-motion` (render static frame if reduced motion; listen for changes optional); pause animation when `document.hidden`; graceful fallback CSS gradient if WebGL context creation fails; clean up geometry/material/renderer/animation/listeners; dark-mode-appropriate lighting/material.
- `src/components/ToolCard.tsx` / `TheoryCard.tsx`: localized metadata props, phase/category badges, accent bar/icon using CSS vars, always-visible CTA on touch (not `opacity-0` only), semantic tokens/dark, min-height alignment.

### 6.5 API Client — `src/lib/api.ts`

- Keep axios instance baseURL `/api`, `X-API-Key` from `NEXT_PUBLIC_API_KEY`.
- Types:
  - `ChatMessage` (`role: 'user' | 'assistant' | 'system'`, `content: string`)
  - `HistoryMessage` (`role: 'user' | 'assistant'`, `content: string`)
  - `ChatRequest`: `prompt`, `history?: HistoryMessage[]`, `reasoning_effort?`, `language?` (`'id'|'en'`), `system_message?`, `use_search?`, `max_tokens?`
  - `ChatResponse`: `response: string`, `model: string`, `tokens_used?: { prompt?: number; completion?: number; total?: number; reasoning?: number }`
- `chatService.sendMessage(data, endpoint: 'elementary'|'middle'|'highschool'|'' = '')`: URL `/chat/${endpoint}` or `/chat`.
- `getChatErrorMessage(error: unknown, locale: Locale): string`: maps:
  - 429 → rate limit message with wait hint
  - 401/403 → access/auth configuration message
  - 404 → endpoint not found
  - 502/504 → AI service unavailable/timeout message (suggest lower effort)
  - 500 → server configuration/general server error
  - network/no response → connection message
  - fallback includes short detail if available, localized.

### 6.6 Data-Driven Catalog — Tools

#### `src/data/tools.ts`

- `export type ToolKind = "custom" | "prompt" | "chat" | "tokenizer"`.
- `ToolMeta`: `slug`, `href` (`/tools/${slug}`), `title: Localized`, `description: Localized`, `phases: string[]` (e.g. `["C"]`, `["D","E","F"]`, display shortened), `phaseLabel: string` (e.g. `"C–F"`), `category: ToolCategory` (translatable category id), `icon: LucideIcon`, `accent: string` (hex), `kind`, `featured?: boolean`, `howItWorks: Localized<string>` (short AI-literacy note), `relatedTheorySlugs?: string[]`, plus config for `prompt`/`chat`/`tokenizer` kinds.
- Generic prompt config: `fields: ToolField[]` (`name`, `type: 'text'|'textarea'|'select'|'slider'|'checkbox'`, `label: Localized`, `placeholder?`, `options?: {value,label:Localized}[]`, `min/max/step?`, `required?`, `defaultValue`), `examples: {label: Localized; values: Record<string, unknown>}[]`, `buildPrompt(values, locale): string`, `submitLabel: Localized`, `useSearchToggle?: boolean` (Fact-Check Detective), `outputTitle: Localized`.
- Chat tool config: `setupFields` (e.g. topic + side for debate; role/field + level for interview), `buildSystemMessage(values, locale): string`, `initialMessage(values, locale): string`, `suggestions: Localized<string>[]`, `useSearchToggle?: boolean`.
- All 21 entries defined in one exported `tools: ToolMeta[]` plus lookup helpers `getToolBySlug(slug)`, `toolCategories`, `filterTools(...)`.
- Categories: `chat` (Chat & Prompting), `writing` (Writing & Language), `study` (Study & Skills), `logic` (Coding & Logic), `data` (Data & Analysis), `ethics` (Critical Thinking & Ethics), `creative` (Creativity & Games).

Catalog (slug — phases — kind):

| # | slug | Title | Phases | Kind | Category |
|---|---|---|---|---|---|
| 1 | `chatbot` | Simple Chatbot | C–F | custom | chat |
| 2 | `story-generator` | Story Generator | C | prompt | creative |
| 3 | `code-explainer` | Code Explainer | D–F | custom | logic |
| 4 | `math-tutor` | Math Tutor | C–E | prompt | study |
| 5 | `translator` | Language Translator | C–D | custom | writing |
| 6 | `quiz-generator` | Quiz Generator | D–F | prompt | study |
| 7 | `animal-guessing` | Animal Guessing Game | C | custom | creative |
| 8 | `data-analysis` | Simple Data Analysis | E–F | custom | data |
| 9 | `prompt-playground` | Prompt Engineering Playground | C–F | prompt | chat |
| 10 | `text-summarizer` | Text Summarizer | D–F | prompt | writing |
| 11 | `essay-coach` | Essay Feedback Coach | D–F | prompt | writing |
| 12 | `concept-simplifier` | Concept Simplifier | C–E | prompt | study |
| 13 | `grammar-coach` | Grammar & Vocabulary Coach | C–D | prompt | writing |
| 14 | `debate-partner` | Debate Partner | D–F | chat | ethics |
| 15 | `fact-check-detective` | Fact-Check Detective | D–F | prompt | ethics |
| 16 | `bias-analyzer` | Bias & Perspective Analyzer | E–F | prompt | ethics |
| 17 | `sentiment-explorer` | Sentiment & Tone Explorer | D–F | prompt | data |
| 18 | `algorithm-planner` | Algorithm & Flowchart Planner | D–F | prompt | logic |
| 19 | `flashcard-generator` | Flashcard Generator | C–F | prompt | study |
| 20 | `interview-coach` | Interview Practice Coach | E–F | chat | study |
| 21 | `token-playground` | Token Playground | C–F | tokenizer | chat |

Each prompt/chat/tokenizer tool includes localized UI fields/examples, a clear “how it works” tip, and response-language instruction injected into `buildPrompt`/`buildSystemMessage` based on locale.

### 6.7 Generic Tool Rendering

- Keep dedicated pages for custom tools: `src/app/tools/chatbot/page.tsx`, `code-explainer/page.tsx`, `translator/page.tsx`, `animal-guessing/page.tsx`, `data-analysis/page.tsx` (all refactored, localized, dark-ready, effort-aware, using shared primitives; remove inner duplicate headers).
- Delete static pages converted to config-driven tools: `story-generator`, `math-tutor`, `quiz-generator` folders (their metadata/config lives in `tools.ts`; dynamic route renders them).
- Add `src/app/tools/[slug]/page.tsx` (server wrapper):
  - Resolve tool by slug; `notFound()` if missing or `kind === "custom"` (custom slugs are handled by static routes).
  - Render client component `<DynamicTool slug={slug} />` which reads `tools` metadata, renders PageWrapper header + `AiSettingsBar` (via PageWrapper) and:
    - `kind === "prompt"`: `PromptToolWorkspace` (fields/examples/output; effort/language/search; loading/error/retry; localStorage not needed).
    - `kind === "chat"`: `ChatToolWorkspace` (setup form if needed → `ChatInterface` with custom system message + endpoint `''`; restart/reset).
    - `kind === "tokenizer"`: `TokenPlayground` client component.
- `src/app/tools/page.tsx`: server wrapper renders client `ToolDirectory`: search input (matches localized title/description/category), phase filter chips (All, C, D, E, F), category filter chips, result count, `ToolCard` grid, empty state. Uses localized strings.
- `src/app/page.tsx`: refactor to use preferences hooks/localized content; remove dead hash effect; accessible tabs (`role=tablist`/`tab`, `aria-selected`); hero copy localized; show counts (21 Tools / 21 Theory); grid of `ToolCard`/`TheoryCard` (localized); CTA links to directories; fix lint. Keep GlassDonut with fallback; display font/typography polish.

### 6.8 Existing Custom Tool Upgrades

All custom pages receive: PageWrapper with localized title/description/icon/accent (no inner duplicate title card), shared `ToolWorkspace`/`OutputPanel`/form primitives, `reasoning_effort` + `language` passed to `chatService`, localized copy/examples/errors, inline error state with retry, semantic tokens/dark mode, accessible labels/aria.

- **Chatbot** (`chatbot/page.tsx` + `ChatInterface`): endpoint `elementary`, search toggle default on, suggestions, new chat, retry as described.
- **Code Explainer**: fix Prism mapping:
  - languages: Python (`prism-python`), JavaScript (`prism-javascript`), Java (`prism-java`), C++ (`prism-cpp`), HTML/CSS (`prism-markup` + `prism-css`, highlight using markup for HTML/CSS or combined; use explicit mapping object).
  - remove unused `languages` import from `prismjs`; remove hidden required input hack; validate on submit with localized error if code empty; disable button appropriately; style editor container for dark mode (CSS overrides for textarea/editor/pre view); keep examples.
- **Translator**: fix quote lint by removing literal wrapping quotes around `{ex.t}` text or using curly quotes; add swap button accessibility label; localized labels/languages (language names preserved); examples; output panel.
- **Animal Guessing**: extract/clarify parsing helper; handle clue-request errors inline (localized) and do not deduct points when clue request fails; localize all strings; preserve single-guess rules and scoring; loading states.
- **Data Analysis**: define typed `GraphDataPoint` (`name: string; [key: string]: string | number`), `ParsedGraph`, `AnalysisResult`; robust JSON fence parser supporting optional whitespace/`\r\n`/language tag and fallback search for first JSON object with `data`; use shared `MarkdownRenderer` (sanitized); localized copy; file input accept labels; error banner inline. Keep Recharts charts; use theme CSS variables for grid/axis/tooltip colors (pass resolved colors or CSS vars) so dark mode readable.
- **Story Generator / Math Tutor / Quiz Generator**: replaced by generic prompt configs in `tools.ts`, preserving fields/examples/output behavior; localized placeholders/examples; response language follows locale.

### 6.9 Token Playground — `src/components/tools/TokenPlayground.tsx`

- Client-only educational demo (no backend call):
  - Textarea input with localized placeholder/examples.
  - Deterministic illustrative tokenizer in `src/lib/tokens.ts`: splits into paragraphs/whitespace/punctuation/word chunks and illustrates common subword splits (e.g., common prefixes/suffixes and long-word chunks), producing token pieces with alternating color chips. Clearly labels result as an **approximate illustration** (not the model's exact tokenizer).
  - Stats: approximate token count, characters, words, characters-per-token estimate; notes on context window/cost/tokenization.
  - Localized explanation sections (what tokens are, why they matter); accessible token chips (`aria-label` per token), dark/light support.
  - No network/cost; works when backend unavailable.

### 6.10 Theory Content & Pages

#### `src/content/theories/` structure

- `src/content/theories/types.ts`: `ArticleBlock` union: `{ type: 'paragraph'; text: Localized }`, `{ type: 'heading'; text: Localized }`, `{ type: 'list'; items: Localized[]; ordered?: boolean }`, `{ type: 'callout'; title?: Localized; text: Localized; tone?: 'info'|'warning'|'tip' }`, `{ type: 'table'; headers: Localized[]; rows: Localized[][] }`, `{ type: 'example'; title?: Localized; text: Localized }`. `TheoryArticle`: `slug`, `title: Localized`, `description: Localized`, `category: TheoryCategory`, `phases: string[]`, `readMinutes: number`, `sections: { id: string; title: Localized; blocks: ArticleBlock[] }[]`, `takeaways: Localized[]`, `discussion: Localized[]`, `relatedToolSlugs: string[]`.
- One file per article under `src/content/theories/<slug>.ts`; `src/content/theories/index.ts` exports `theories` metadata list + `theoryArticles: Record<string, TheoryArticle>` + lookup helpers/categories.
- `src/data/theories.ts` exports the metadata list derived from the article registry for navigation/directory, with icon/category/accent/phase/title/description/readMinutes (compatible imports updated).

Catalog (slug — phases — category):

| # | slug | Title | Phases | Category |
|---|---|---|---|---|
| 1 | `how-ai-is-trained` | How AI is Trained | D–F | fundamentals |
| 2 | `environmental-concern` | AI Environmental Concern | D–F | society |
| 3 | `ai-bias` | AI Bias & Fairness | D–F | ethics |
| 4 | `open-vs-closed` | Open vs Closed Source AI | D–F | society |
| 5 | `social-media-algorithms` | Social Media Algorithms | C–E | digital |
| 6 | `ai-copyright` | AI & Copyright | D–F | ethics |
| 7 | `ai-hallucinations` | AI Hallucinations | D–F | literacy |
| 8 | `nvidia-ai-revolution` | NVIDIA & the AI Hardware Revolution | D–F | fundamentals |
| 9 | `what-is-ai` | What Is Artificial Intelligence? | C | fundamentals |
| 10 | `how-llms-work` | How Large Language Models Work | D–F | fundamentals |
| 11 | `tokens-embeddings-context` | Tokens, Embeddings & Context Windows | D–F | fundamentals |
| 12 | `prompt-engineering-basics` | Prompt Engineering Basics | C–F | literacy |
| 13 | `machine-learning-basics` | Machine Learning Basics | D–F | fundamentals |
| 14 | `neural-networks` | Neural Networks & Deep Learning | E–F | fundamentals |
| 15 | `ai-agents-tools-rag` | AI Agents, Tools & Retrieval (RAG) | E–F | fundamentals |
| 16 | `data-privacy` | Data Privacy & Responsible AI Use | C–F | ethics |
| 17 | `deepfakes` | Deepfakes & Synthetic Media | D–F | literacy |
| 18 | `ai-future-of-work` | AI & the Future of Work | E–F | society |
| 19 | `ai-in-indonesia` | AI in Everyday Life & Indonesia | C–E | society |
| 20 | `ai-safety` | AI Safety & Human Oversight | E–F | ethics |
| 21 | `evaluating-ai-output` | Evaluating AI Output: A Critical Thinking Checklist | D–F | literacy |

Theory categories: `fundamentals` (AI Basics), `ethics` (Ethics & Safety), `society` (Society & Future), `digital` (Digital & Media Literacy), `literacy` (Critical AI Literacy).

Content requirements:
- All 21 articles exist in both Indonesian and English with equivalent, substantive educational content (existing 8 rewritten from current pages preserving core facts; new 13 researched from curriculum/AI-literacy topics). Each article: intro section by default from description + 3–6 sections with paragraphs/lists/callouts/examples, 3–5 key takeaways, 2–4 discussion questions, 1–3 related tools, realistic `readMinutes`.
- All content must pass lint (strings are data, no raw unescaped JSX), render via shared sanitized Markdown? Article blocks render as React elements (no `dangerouslySetInnerHTML`); optional inline Markdown in paragraph/callout rendered through `MarkdownRenderer` with sanitization.
- Delete old static theory folders (`src/app/theory/<slug>/page.tsx` × 8) and create dynamic `src/app/theory/[slug]/page.tsx`:
  - Server wrapper: `generateStaticParams()` for 21 slugs; validates slug, `notFound()` if missing; passes slug to client `TheoryArticleView`.
  - `TheoryArticleView`: PageWrapper header (localized title, description, icon, accent), category/phase/read-time badges, table of contents (section anchors, sticky on desktop), structured sections/blocks, key takeaways card, discussion questions card, related tools cards, prev/next article navigation, back-to-theory link. Uses semantic tokens/dark; typography prose/scaled styles; `scroll-margin-top` for anchors.
- `src/app/theory/page.tsx`: client `TheoryDirectory` with localized search, category filter chips, phase filter, result count, cards, empty state.
- Existing theory illustrations are plain JSX in old pages; migrated content uses structured blocks/icons/emojis sparingly and persists key facts (e.g., training CO2 figures, copyright cases, hallucination examples).

### 6.11 Localization Coverage Checklist

Localized (`id`/`en`) content and strings include: navigation labels/tooltips, toggles/aria-labels, home hero/CTA/tabs/section descriptions, all tool titles/descriptions/fields/options/placeholders/examples/buttons/loading/empty/error/how-it-works, chatbot strings, chat settings bar/effort labels/descriptions, theory directory filters, all 21 articles (block content), contributions page, footer, breadcrumbs sections, and not-found/empty states. Root layout metadata remains static (bilingual-descriptive title/description) because locale is client-persisted; all visible page content is localized. Numbers/dates use locale-neutral formatting.

---

## 7. Data Flow & Interactions

1. **Preferences:** On load, blocking script applies dark class/lang; React stores hydrate from DOM/localStorage via `useSyncExternalStore`. Toggling theme/language/effort updates localStorage, DOM attributes, and re-renders subscribed components.
2. **AI request:** Tool/chat invokes `chatService.sendMessage({ prompt, history?, system_message?, use_search?, reasoning_effort: effort, language: locale }, endpoint)`. Next rewrite proxies `/api/*` to backend `/chat/*`.
3. **Backend validation/auth/rate limit:** Pydantic validates body; middleware checks key (401/403) and rate limit (429) returning JSON; router applies level prompt (if endpoint-specific) and invokes chat service.
4. **Responses API:** Service posts to `/v1/responses` with `gpt-6-luna`, `store:false`, `reasoning.effort`, `max_output_tokens`, `instructions`, input items. If search enabled and model emits `web_search` function_call, service runs Tavily asynchronously, replays output items + `function_call_output`, and issues follow-up with same effort/instructions. Aggregates tokens.
5. **Response:** Frontend receives typed `ChatResponse`; single-shot tools render sanitized Markdown in `OutputPanel`; chat appends assistant message and scrolls to bottom. Errors map to localized inline message with retry.

---

## 8. Error Handling & Edge Cases

| Layer | Condition | Behavior |
|---|---|---|
| Backend | Missing/invalid env keys | `/health` reports flags; chat 500 JSON; search tool returns explanatory string to model |
| Backend | Validation failure | FastAPI 422 JSON (effort/language/prompt/history/max_tokens) |
| Backend | Auth missing/invalid | JSON 401/403 from middleware; CORS headers intact |
| Backend | Rate limit exceeded | JSON 429 + `Retry-After: 60` |
| Backend | OpenAI 4xx | Sanitized upstream `error.message`, same 4xx status; logged |
| Backend | OpenAI 5xx / connection / timeout | 502/504 JSON with actionable message; timeout 60s |
| Backend | Malformed tool args / unknown tool | Error string as `function_call_output`; model responds gracefully (no crash) |
| Backend | Tool round limit exceeded | 502 JSON |
| Backend | Incomplete/no output (e.g., reasoning consumed budget) | Return partial text if present; else 502 actionable message; log status/reason |
| Backend | Tavily error/no key | Tool output string; response still returned with caveat |
| Frontend | 429/401/403/404/5xx/network/timeout | Localized message via `getChatErrorMessage`; retry button for single-shot/chat; no API history pollution |
| Frontend | Empty input / code / required field | Button disabled or localized validation message; no API call |
| Frontend | Invalid slug | Next `notFound()` → 404 page |
| Frontend | localStorage unavailable/invalid values | Fallback defaults (`id`, system theme/light, `low`); no crash |
| Frontend | WebGL/HDR failure | GlassDonut CSS gradient fallback; page remains usable |
| Frontend | xlsx/txt parse failure | Localized inline error, no unhandled rejection |
| Frontend | JSON extraction failure in Data Analysis | Render text analysis without chart; no crash |

---

## 9. Testing & Verification Plan

### Backend automated tests (`backend/tests/`, pytest)

Use `httpx.MockTransport` injection or monkeypatched client factory for service tests; FastAPI `TestClient` for routes/middleware with service mocked where needed.

1. **Chat service request shape:** default request sends `model="gpt-6-luna"`, `store=false`, `reasoning={"effort":"low"}`, `max_output_tokens=2000`, input history+prompt, instructions only when system prompt/custom message provided, no `temperature`, no tools when `use_search=false`.
2. **Effort propagation:** each of the 6 valid efforts appears in payload; invalid effort yields 422 via API.
3. **Language & prompts:** `language="id"` vs `"en"` selects matching level system prompt; custom `system_message` overrides; `/chat` passes provided system message; level endpoints preserve requested effort/language/max_tokens.
4. **Responses parsing:** extracts text from multiple message output items; aggregates usage including reasoning tokens.
5. **Tavily tool loop:** mocked first response emits `function_call` web_search; tool mocked returns result; second request input includes original output items + `function_call_output` with matching `call_id`; same effort/instructions/tools; final text returned; usage summed across rounds. Tool args parse error and unknown tool emit error output without crash. Missing TAVILY key yields explanatory tool output. Tool round cap returns 502.
6. **Errors:** upstream 4xx detail parsing; 5xx/timeout mapping; incomplete with/without partial text; empty output 502.
7. **Middleware/API:** missing/invalid API key → JSON 401/403; rate limit 11th request within window → JSON 429 + Retry-After; excluded paths accessible without key; root/health payload includes model and configured flags; compare_digest behavior preserved.
8. **Response contract:** all 4 chat endpoints return `response`, `model`, `tokens_used`.

Run via `uv run pytest` from `backend/`.

### Frontend automated gates

From `frontend/`:

- `npm run lint` — 0 errors, 0 warnings.
- `npm run typecheck` (`tsc --noEmit`) — pass.
- `npm run build` — production build succeeds (including static generation of 21 tool/theory routes).

### Manual/browser verification (agent-browser)

Start backend + frontend locally (mock or real backend as available; avoid unnecessary paid calls, use at least one live smoke if env keys available):

1. Home loads without console errors; hero donut renders or gracefully falls back; tabs switch with keyboard/mouse.
2. Theme toggle: light→dark→light persists after reload; no white flash on dark load; text/cards/charts/editor readable.
3. Language toggle: ID↔EN updates nav, home, tool UI, theory content, contributions/footer, `<html lang>`; persists after reload; AI prompt includes selected language.
4. AI Settings bar appears on tool routes; effort selection persists and is sent in request (verify via network/trace or backend log); all 6 options present; note visible.
5. Directory pages: all 21 tools and 21 theories listed; search, category and phase filters work; empty state works; all card links resolve (no 404).
6. Generic tools: Story Generator, Math Tutor, Quiz Generator load via dynamic route; Prompt Playground and at least 2 new prompt tools generate output with mocked/real backend; Debater/Interview chat setup + multi-turn chat works; Token Playground works offline and displays approximate disclaimer/tokens.
7. Custom tools: Chatbot sends effort/language/search; search toggle works; retry/new chat; Code Explainer highlights Python/JS/C++/HTML-CSS correctly; Data Analysis renders sanitized Markdown + chart from sample data; Translator swap works; Animal Guessing starts game, requests clue, shows error state gracefully if failed.
8. Error handling: stop backend or force 429 path → localized error + retry; no console fatal errors.
9. Responsive check at mobile (~390px) and desktop (~1440px): nav menu, toggles, workspaces, theory article readable.

### Docs verification

Confirm `frontend/README.md`, `backend/README.md`, root `README.md`, and `docs/troubleshooting.md` describe the new behavior and have no stale Chat Completions/temperature/slowapi references.

---

## 10. File-Level Change Map

### Backend (modify/new/delete)

- Modify: `backend/main.py`, `middleware.py`, `models.py`, `logger.py`, `routers/chat.py`, `prompts/prompts.py`, `prompts/__init__.py`, `tools/base.py`, `tools/search.py`, `requirements.txt`, `pyproject.toml`, `uv.lock` (via uv), `README.md`, `deploy.ps1` (timeout docs), `.env.example` (only if documentation clarifications needed).
- New: `backend/config.py`, `backend/services/__init__.py`, `backend/services/chat_service.py`, `backend/tests/__init__.py`, `backend/tests/test_chat_service.py`, `backend/tests/test_api.py`.
- Remove: `slowapi` dependency references (no file to delete).

### Frontend (new/modify/delete)

- New: `src/lib/preferences.ts`, `src/lib/i18n.ts`, `src/lib/tokens.ts`, `src/components/LanguageToggle.tsx`, `src/components/ThemeToggle.tsx`, `src/components/AiSettingsBar.tsx`, `src/components/tools/ToolWorkspace.tsx`, `src/components/tools/OutputPanel.tsx`, `src/components/tools/Field.tsx`, `src/components/tools/ExampleList.tsx`, `src/components/tools/PromptToolWorkspace.tsx`, `src/components/tools/ChatToolWorkspace.tsx`, `src/components/tools/TokenPlayground.tsx`, `src/components/tools/DynamicTool.tsx`, `src/components/Directories/SearchFilterBar.tsx`, `src/components/Directories/ToolDirectory.tsx`, `src/components/Directories/TheoryDirectory.tsx`, `src/components/theory/TheoryArticleView.tsx`, `src/content/theories/types.ts`, `src/content/theories/index.ts`, 21 files at `src/content/theories/<slug>.ts`, `src/app/tools/[slug]/page.tsx`, `src/app/theory/[slug]/page.tsx`.
- Modify: `src/app/layout.tsx`, `globals.css`, `page.tsx`, `tools/page.tsx`, `theory/page.tsx`, `contributions/page.tsx`, `src/data/tools.tsx` → `src/data/tools.ts`, `src/data/theories.tsx` → `src/data/theories.ts`, `src/lib/api.ts`, all components listed in §6.4, custom tool pages (`chatbot`, `code-explainer`, `translator`, `animal-guessing`, `data-analysis`), `next.config.ts`, `package.json`/`package-lock.json` (via npm for @types/three move + script), `Dockerfile`, `.env.example`, `README.md`.
- Delete: `src/components/Icons.tsx`, old static theory route folders (`src/app/theory/<8 slugs>/page.tsx`), converted tool folders (`story-generator`, `math-tutor`, `quiz-generator`), unused `public/{next,vercel,globe,window,file}.svg`.

### Root/Docs

- Modify: `README.md`, `docs/troubleshooting.md` (and optionally `docs/teacher_guide.md` where counts/endpoints/steps are stale).
- New: this spec (`docs/superpowers/specs/2026-12-16-revamp-design.md`) and implementation plan (next phase, `docs/superpowers/plans/...` via writing-plans).

---

## 11. Risks & Mitigations

- **Responses API payload/response mismatch:** Raw REST parsing differs from Chat Completions (output items vs choices). Mitigate with isolated service + mocked-transport tests covering text/tool/reasoning/usage before live smoke.
- **Reasoning tokens consuming output budget:** Default `max_tokens=2000`, actionable incomplete-response error, effort descriptions in UI; default effort low.
- **Tavily quota/availability:** User controls search toggle in chatbot and Fact-Check tool (default off in Fact-Check; chatbot preserves current default on with visible toggle); max 3 results, basic depth; missing key degrades to explanatory tool output.
- **Dark mode inconsistencies in custom surfaces (Prism editor, Recharts, Markdown):** Explicit CSS variable/themed props and browser verification in both modes.
- **Large bilingual content volume:** Structured per-article data files, concise sections (3–6 sections, takeaways, discussion), consistent templates; content checked via typecheck/build and sampled E2E.
- **Hydration mismatch from preferences:** `useSyncExternalStore` with stable server snapshots + blocking theme script; `suppressHydrationWarning` on `<html>`.
- **API compatibility:** Endpoints and `response` field preserved; removed `model`/`temperature` ignored via Pydantic extras; docs updated. Level endpoints now return full `ChatResponse` (superset).
- **Auth change scope:** Only JSON error handling + `compare_digest`; explicitly approved in this spec; no key generation/distribution changes.

---

## 12. Acceptance Criteria

- [ ] All 4 chat endpoints work via Responses API with fixed `gpt-6-luna`, `store:false`, validated `reasoning_effort` (6 levels), validated `language` (`id`/`en`), and Tavily function-calling when `use_search=true`.
- [ ] Thinking effort selector is visible on all tool pages, persisted, and included in every AI request; AI responses follow selected language.
- [ ] English/Indonesian toggle and Light/Dark toggle are in Navigation + mobile menu, persisted, accessible, flash-free on load, and apply across the entire app including theory articles and custom tools.
- [ ] Catalog has 21 AI Tools and 21 AI Theory articles, all reachable, searchable/filterable on directory pages, localized, dark-mode-ready, with no 404s or dead links.
- [ ] Dead code/files/dependencies removed (`Icons.tsx`, unused SVGs, `slowapi`, duplicate nav data, unused imports/vars).
- [ ] Bug fixes verified: middleware JSON errors, Prism language map, sanitized Markdown everywhere, Data Analysis types/parser, Translator lint, Animal Guessing clue error handling, Next Dockerfile Node 22, configurable backend rewrite URL.
- [ ] `uv run pytest` passes; `npm run lint` (0 errors/warnings), `npm run typecheck`, `npm run build` pass.
- [ ] Browser verification completes across themes, locales, tool types, error states, and mobile/desktop viewports.
- [ ] Documentation updated; no stale references to Chat Completions/temperature/slowapi/8-tool catalog.
