# KKA Resources Backend

FastAPI educational LLM proxy for the Indonesian **Koding dan Kecerdasan Artifisial (KKA)** curriculum (Fase C–F).

## Overview

- Uses OpenAI's **Responses API** (`/v1/responses`) with the fixed model **`gpt-6-luna`**.
- Selectable **thinking effort** via `reasoning.effort`: `none`, `low`, `medium`, `high`, `xhigh`, `max` (default `low`).
- **Tavily** is the only web-search provider, exposed as a Responses API function tool (`web_search`) so it works at any thinking effort without paid OpenAI web search.
- Stateless and privacy-first: every OpenAI request sets **`store: false`**; conversations are never persisted server-side.
- `X-API-Key` authentication, in-memory rate limiting (10 requests/minute per IP), CORS, bilingual education-level system prompts.
- Middleware returns clean JSON errors (`401`, `403`, `429`, `500`) and uses constant-time key comparison.

## Architecture

```
Next.js frontend / Colab notebooks
        │  POST /chat, /chat/elementary, /chat/middle, /chat/highschool
        │  Header: X-API-Key
        ▼
FastAPI (middleware: CORS → API key → rate limit → router)
        │  services/chat_service.py
        ▼
OpenAI Responses API (gpt-6-luna, store:false, reasoning.effort)
        │  optional function_call "web_search" (when use_search=true)
        ▼
Tavily API (search_depth="basic", max_results=3)
```

## Endpoints

| Method | Path | Auth | Description |
| --- | --- | --- | --- |
| GET | `/` | No | Service info and available endpoints |
| GET | `/health` | No | Health/config flags (`openai_configured`, `api_key_configured`, `tavily_configured`, `model`) |
| POST | `/chat` | Yes | General chat with optional custom `system_message` |
| POST | `/chat/elementary` | Yes | Phase C (Kelas 5–6 SD) system prompt |
| POST | `/chat/middle` | Yes | Phase D (Kelas 7–9 SMP) system prompt |
| POST | `/chat/highschool` | Yes | Phase E–F (Kelas 10–12 SMA/SMK) system prompt |

`/docs`, `/redoc`, and `/openapi.json` are also public.

## Request & Response

### Request body (`ChatRequest`)

| Field | Type | Default | Notes |
| --- | --- | --- | --- |
| `prompt` | string (required, min 1) | — | User message |
| `reasoning_effort` | `none \| low \| medium \| high \| xhigh \| max` | `low` | Thinking effort |
| `language` | `id \| en` | `id` | Language of level prompts and model guidance |
| `max_tokens` | int 1–8000 | `2000` | Maps to `max_output_tokens` (includes reasoning tokens) |
| `system_message` | string? | `null` | Custom instructions (overrides level prompt on level endpoints) |
| `history` | `[{role: "user" \| "assistant", content: string}]?` | `null` | Prior turns; `system` role is rejected |
| `use_search` | boolean | `false` | Enables Tavily `web_search` function calling |

Unknown legacy fields (`model`, `temperature`) are ignored. The model is always `gpt-6-luna`.

### Response (`ChatResponse`)

```json
{
  "response": "Jawaban AI...",
  "model": "gpt-6-luna",
  "tokens_used": {
    "prompt": 120,
    "completion": 85,
    "total": 205,
    "reasoning": 40
  }
}
```

`tokens_used` aggregates usage across any Tavily tool-call rounds.

### Example

```bash
curl -X POST "http://localhost:8000/chat/elementary" \
  -H "X-API-Key: your-backend-api-key" \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Apa itu kecerdasan artifisial?",
    "reasoning_effort": "low",
    "language": "id",
    "use_search": false
  }'
```

```bash
curl -X POST "http://localhost:8000/chat" \
  -H "X-API-Key: your-backend-api-key" \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Apa berita teknologi AI terbaru minggu ini?",
    "reasoning_effort": "medium",
    "language": "id",
    "use_search": true
  }'
```

## Local Development

Dependencies are managed with **uv**.

```bash
cd backend
uv sync
cp .env.example .env    # then fill in secrets
# load env vars in your shell (or use your preferred env loader)
uv run uvicorn main:app --reload
```

Run tests:

```bash
uv run pytest -q
```

To update runtime pins used by the Dockerfile:

```bash
uv export --no-hashes --no-dev --format requirements-txt -o requirements.txt
```

## Environment Variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `OPENAI_API_KEY` | Yes | OpenAI API key for Responses API |
| `API_KEY` | Yes | Shared secret clients send as `X-API-Key` |
| `TAVILY_API_KEY` | For search | Tavily free-tier key; search degrades gracefully if missing |
| `GOOGLE_PROJECT_ID` | Deploy only | Google Cloud project for deployment |
| `BACKEND_API_URL` | Deploy only | Deployed service URL used by notebooks/docs |

## Behavior & Error Handling

- **Validation errors**: `422` with FastAPI validation details.
- **Auth/config**: missing `API_KEY` → `500` JSON; missing header → `401`; wrong key → `403`.
- **Rate limit**: 11th request in 60s per IP → `429` JSON with `Retry-After: 60`.
- **Upstream OpenAI 4xx**: sanitized `error.message`, same 4xx status.
- **Upstream 5xx / network**: `502` JSON; timeouts: `504` JSON.
- **Tavily tool loop**: at most 5 tool execution rounds; tool errors (bad JSON args, unknown tool, missing key, network error) are returned to the model as text instead of crashing. Exceeding the round limit returns `502`.
- **Incomplete responses**: partial text is returned if present; otherwise `502` with an actionable message about lowering thinking effort or increasing `max_tokens`.
- **Search/effort compatibility**: Tavily runs through Responses API function calling, so any thinking effort works with `use_search=true`.

## Deployment (Google Cloud Run)

`deploy.ps1` loads `backend/.env` and deploys the service. Recommended: allow a **60s request timeout** so high thinking effort can finish.

```powershell
cd backend
.\deploy.ps1
```

Keep `OPENAI_API_KEY`, `TAVILY_API_KEY`, and `API_KEY` in environment variables / secret manager; never commit `.env` or `app.log`.

## Project Layout

```
backend/
├── main.py                     # create_app() factory + module-level app
├── config.py                   # fixed model, effort/language constants, timeouts
├── models.py                   # Pydantic request/response models
├── middleware.py               # API key auth + per-IP sliding-window rate limit
├── logger.py                   # stdout + app.log logging
├── prompts/prompts.py          # bilingual level system prompts
├── routers/chat.py             # four chat endpoints
├── services/chat_service.py    # Responses API calls + Tavily function-calling loop
├── tools/base.py               # BaseTool interface
├── tools/search.py             # TavilySearchTool (Responses function schema)
└── tests/                      # pytest suite (mocked HTTP transport)
```

## License

MIT — see root `LICENSE`.
