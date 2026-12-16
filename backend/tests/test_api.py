"""API-level tests for router, middleware, and app endpoints."""
import pytest
from fastapi.testclient import TestClient

from main import create_app
from models import ChatRequest, ChatResponse
from prompts.prompts import get_system_prompt
from routers import chat as chat_router

AUTH_HEADERS = {"X-API-Key": "test-api-key"}


@pytest.fixture(autouse=True)
def env(monkeypatch):
    monkeypatch.setenv("OPENAI_API_KEY", "test-openai-key")
    monkeypatch.setenv("API_KEY", "test-api-key")
    monkeypatch.setenv("TAVILY_API_KEY", "test-tavily-key")


@pytest.fixture
def captured(monkeypatch):
    calls: list[dict] = []

    async def fake_run_chat(request: ChatRequest, *, instructions=None):
        calls.append({"request": request, "instructions": instructions})
        return ChatResponse(
            response="Jawaban uji",
            model="gpt-6-luna",
            tokens_used={"prompt": 1, "completion": 2, "total": 3, "reasoning": 0},
        )

    monkeypatch.setattr(chat_router, "run_chat", fake_run_chat)
    return calls


@pytest.fixture
def client():
    return TestClient(create_app())


def test_auth_errors_are_json(client):
    response = client.post("/chat", json={"prompt": "hi"})
    assert response.status_code == 401
    assert "detail" in response.json()

    response = client.post(
        "/chat", json={"prompt": "hi"}, headers={"X-API-Key": "wrong"}
    )
    assert response.status_code == 403
    assert "detail" in response.json()


def test_cors_headers_preserved_on_errors(client):
    response = client.post(
        "/chat",
        json={"prompt": "hi"},
        headers={"Origin": "https://example.test"},
    )
    assert response.status_code == 401
    assert "access-control-allow-origin" in response.headers


def test_public_endpoints_accessible_without_key(client):
    root = client.get("/")
    assert root.status_code == 200
    assert set(root.json()["available_endpoints"]) == {
        "/chat",
        "/chat/elementary",
        "/chat/middle",
        "/chat/highschool",
    }
    health = client.get("/health")
    assert health.status_code == 200
    body = health.json()
    assert body["model"] == "gpt-6-luna"
    assert body["openai_configured"] is True
    assert body["api_key_configured"] is True
    assert body["tavily_configured"] is True
    assert client.get("/openapi.json").status_code == 200
    assert client.get("/docs").status_code == 200


def test_health_reports_missing_tavily(client, monkeypatch):
    monkeypatch.delenv("TAVILY_API_KEY", raising=False)
    body = client.get("/health").json()
    assert body["tavily_configured"] is False


def test_rate_limit_returns_json_429(client, captured):
    for _ in range(10):
        ok = client.post(
            "/chat", json={"prompt": "hi"}, headers=AUTH_HEADERS
        )
        assert ok.status_code == 200
    limited = client.post("/chat", json={"prompt": "hi"}, headers=AUTH_HEADERS)
    assert limited.status_code == 429
    assert "detail" in limited.json()
    assert limited.headers.get("Retry-After") == "60"


def test_chat_endpoint_passes_system_message_and_effort(client, captured):
    response = client.post(
        "/chat",
        json={
            "prompt": "Halo",
            "system_message": "Be kind",
            "reasoning_effort": "high",
            "max_tokens": 1200,
            "language": "en",
        },
        headers=AUTH_HEADERS,
    )
    assert response.status_code == 200
    body = response.json()
    assert body["response"] == "Jawaban uji"
    assert body["model"] == "gpt-6-luna"
    assert body["tokens_used"]["total"] == 3
    call = captured[0]
    assert call["instructions"] == "Be kind"
    assert call["request"].reasoning_effort == "high"
    assert call["request"].max_tokens == 1200
    assert call["request"].language == "en"


def test_chat_without_system_message_has_no_instructions(client, captured):
    response = client.post(
        "/chat", json={"prompt": "Halo"}, headers=AUTH_HEADERS
    )
    assert response.status_code == 200
    assert captured[0]["instructions"] is None


@pytest.mark.parametrize(
    "level,path",
    [
        ("elementary", "/chat/elementary"),
        ("middle", "/chat/middle"),
        ("highschool", "/chat/highschool"),
    ],
)
@pytest.mark.parametrize("language", ["id", "en"])
def test_level_endpoints_apply_language_prompt_and_preserve_effort(
    client, captured, level, path, language
):
    response = client.post(
        path,
        json={
            "prompt": "Halo",
            "language": language,
            "reasoning_effort": "xhigh",
            "max_tokens": 1500,
            "use_search": True,
        },
        headers=AUTH_HEADERS,
    )
    assert response.status_code == 200
    assert response.json()["model"] == "gpt-6-luna"
    call = captured[0]
    assert call["instructions"] == get_system_prompt(level, language)
    assert call["request"].reasoning_effort == "xhigh"
    assert call["request"].max_tokens == 1500
    assert call["request"].use_search is True


def test_level_endpoint_respects_custom_system_message(client, captured):
    response = client.post(
        "/chat/middle",
        json={"prompt": "Halo", "system_message": "Custom prompt"},
        headers=AUTH_HEADERS,
    )
    assert response.status_code == 200
    assert captured[0]["instructions"] == "Custom prompt"


@pytest.mark.parametrize(
    "payload",
    [
        {"prompt": "hi", "reasoning_effort": "ultra"},
        {"prompt": "hi", "language": "fr"},
        {"prompt": "hi", "max_tokens": 0},
        {"prompt": "hi", "history": [{"role": "system", "content": "x"}]},
        {"prompt": ""},
    ],
)
def test_validation_errors_422(client, payload):
    response = client.post("/chat", json=payload, headers=AUTH_HEADERS)
    assert response.status_code == 422


def test_invalid_api_key_config_returns_json_500(client, monkeypatch, captured):
    monkeypatch.delenv("API_KEY", raising=False)
    response = client.post("/chat", json={"prompt": "hi"})
    assert response.status_code == 500
    assert "detail" in response.json()
