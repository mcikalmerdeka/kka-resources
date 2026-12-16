# KKA Lab — Troubleshooting

Common issues and fixes for the revamped KKA Lab app (Next.js 16 frontend + FastAPI/Responses API backend).

## Frontend

### `npm run dev` / `npm run build` fails on Node version

Next.js 16 requires Node.js **20.9+**. Use Node **22 LTS** or newer (matching the `node:22-alpine` Dockerfile).

```bash
node --version   # should be v22+
```

### API calls return 404 or hit the wrong backend

The frontend rewrites `/api/*` to the backend URL in `next.config.ts`:

1. Preferred: set `BACKEND_URL` (server-side) in `.env.local` or deployment env.
2. Fallback: `NEXT_PUBLIC_API_URL`.
3. Final fallback: the production Cloud Run URL.

Restart `npm run dev` after editing env files.

### 401 / 403 from the API

- `NEXT_PUBLIC_API_KEY` must match the backend `API_KEY`.
- Missing header → `401`; wrong key → `403`.
- After changing `.env.local`, rebuild/restart the frontend because `NEXT_PUBLIC_*` values are embedded at build time.

### 429 Too Many Requests

The backend allows **10 requests per minute per IP**. Wait ~60 seconds, or for classroom demos use screen sharing / request a higher limit by deploying your own backend instance.

### 502 / 504 or "model ran out of tokens while thinking"

- **502/504**: the AI service was temporarily unavailable or timed out (60s backend timeout). Retry, or lower the **Thinking effort** in the AI settings bar.
- **Token budget**: reasoning tokens count toward `max_tokens` (default 2000). At `high`/`xhigh`/`max` effort, complex tasks may exhaust the budget before producing text. Lower the thinking effort or raise `max_tokens` in the request.
- Check backend logs and `OPENAI_API_KEY`.

### Thinking effort selection seems ignored

- The selection is stored in `localStorage` under `kka-thinking-effort` and sent as `reasoning_effort` on every request.
- Verify in browser devtools → Network → request payload.
- If the backend rejects an unknown value, confirm you are on the updated backend (effort is validated; invalid values return 422).

### Web search not returning results

- Web search uses **Tavily** (free tier quota) through `use_search: true`.
- Set `TAVILY_API_KEY` on the backend; when missing, the model receives an explanatory tool message instead of crashing.
- Simple Chatbot has a search toggle; Fact-Check Detective has an optional search toggle.
- If Tavily's quota is exhausted or the key is invalid, turn off search and rely on model knowledge / other sources.

### Language toggle or dark mode resets / flashes

- Preferences are stored in `localStorage`: `kka-locale`, `kka-theme`, `kka-thinking-effort`.
- An inline script in `layout.tsx` applies the stored theme/language before hydration to avoid flashes.
- If localStorage is blocked (private mode/extension), the app falls back to defaults: Indonesian, system theme, low effort.
- Use the header toggles or clear site data to reset preferences.

### `npm run typecheck` complains about stale `.next` route types

If you deleted/renamed routes while a dev server was running, remove the generated cache and re-run:

```bash
rm -rf .next    # PowerShell: Remove-Item -Recurse -Force .next
npm run typecheck
```

### Lint fails with unescaped quote errors

Do not disable rules. Use typographic quotes/HTML entities in JSX text or move long copy into localized data modules. Baseline should be 0 errors / 0 warnings.

### Charts or code editor look unreadable in dark mode

Ensure you are using `var(--chart-*)` colors and the `.code-editor` overrides in `globals.css`; hardcoded light colors should be replaced with semantic tokens (`bg-card`, `text-foreground`, `border-border`, etc.).

## Backend

### Missing `OPENAI_API_KEY` / configuration errors

- `/health` shows `openai_configured`, `api_key_configured`, `tavily_configured`, and `model`.
- Set env vars in `backend/.env` (for `deploy.ps1`) or your shell/Cloud Run service.
- Missing `API_KEY` → JSON `500` "API key not set".

### Tests

```bash
cd backend
uv sync
uv run pytest -q
```

The tests mock OpenAI via `httpx.MockTransport` and patch Tavily, so they need no real API keys or network calls.

### Resetting dependencies

```bash
cd backend
uv sync              # install from uv.lock
uv export --no-hashes --no-dev --format requirements-txt -o requirements.txt
```

### Cloud Run deployment

`deploy.ps1` deploys with `gcloud run deploy`. Use a **60s timeout** so higher thinking efforts have time to complete:

```powershell
gcloud run services update llm-proxy --region us-central1 --timeout 60
```

### Privacy

Every OpenAI Responses request sets `store: false`; the backend keeps no conversation storage. Logs contain request path/method/status/timing, not prompts.

## Where to learn more

- [`../README.md`](../README.md) — project overview and quick start
- [`../backend/README.md`](../backend/README.md) — API reference and backend development
- [`../frontend/README.md`](../frontend/README.md) — frontend structure and scripts
- [`teacher_guide.md`](teacher_guide.md) — classroom usage guide
