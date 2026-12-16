"""Tests for backend config, models, prompts, and tools."""
import asyncio

import pytest
from pydantic import ValidationError

from config import (
    ALLOWED_LANGUAGES,
    ALLOWED_REASONING_EFFORTS,
    DEFAULT_LANGUAGE,
    DEFAULT_MAX_OUTPUT_TOKENS,
    DEFAULT_REASONING_EFFORT,
    MODEL_ID,
)
from models import ChatRequest, ChatResponse, HistoryMessage
from prompts.prompts import get_system_prompt
from tools.search import TavilySearchTool


def test_config_values():
    assert MODEL_ID == "gpt-6-luna"
    assert ALLOWED_REASONING_EFFORTS == ("none", "low", "medium", "high", "xhigh", "max")
    assert DEFAULT_REASONING_EFFORT == "low"
    assert DEFAULT_MAX_OUTPUT_TOKENS == 2000
    assert ALLOWED_LANGUAGES == ("id", "en")
    assert DEFAULT_LANGUAGE == "id"


def test_chat_request_defaults():
    request = ChatRequest(prompt="hi")
    assert request.max_tokens == 2000
    assert request.reasoning_effort == "low"
    assert request.language == "id"
    assert request.use_search is False
    assert request.system_message is None
    assert request.history is None


def test_chat_request_ignores_legacy_extras():
    request = ChatRequest(prompt="hi", model="old-model", temperature=0.7)
    assert not hasattr(request, "model")
    assert not hasattr(request, "temperature")


@pytest.mark.parametrize(
    "payload",
    [
        {"prompt": "hi", "reasoning_effort": "ultra"},
        {"prompt": "hi", "language": "fr"},
        {"prompt": "hi", "max_tokens": 0},
        {"prompt": "hi", "max_tokens": 999999},
        {"prompt": ""},
    ],
)
def test_chat_request_validation(payload):
    with pytest.raises(ValidationError):
        ChatRequest(**payload)


def test_history_message_rejects_system_role():
    with pytest.raises(ValidationError):
        HistoryMessage(role="system", content="nope")


def test_chat_response_shape():
    response = ChatResponse(
        response="ok",
        model="gpt-6-luna",
        tokens_used={"prompt": 1, "completion": 2, "total": 3, "reasoning": 0},
    )
    assert response.response == "ok"
    assert response.model == "gpt-6-luna"
    assert response.tokens_used["total"] == 3


def test_system_prompts_are_bilingual():
    for level in ("elementary", "middle", "highschool"):
        prompt_id = get_system_prompt(level, "id")
        prompt_en = get_system_prompt(level, "en")
        assert "Bahasa Indonesia" in prompt_id
        assert "English" in prompt_en
        assert prompt_id != prompt_en
    assert get_system_prompt("elementary") == get_system_prompt("elementary", "id")


def test_system_prompt_unknown_keys():
    with pytest.raises(KeyError):
        get_system_prompt("college", "id")
    with pytest.raises(KeyError):
        get_system_prompt("elementary", "fr")


def test_tavily_tool_definition():
    definition = TavilySearchTool().definition()
    assert definition["type"] == "function"
    assert definition["name"] == "web_search"
    assert definition["strict"] is True
    params = definition["parameters"]
    assert params["type"] == "object"
    assert params["additionalProperties"] is False
    assert params["required"] == ["query"]
    assert params["properties"]["query"]["type"] == "string"


def test_tavily_tool_missing_key_returns_message(monkeypatch):
    monkeypatch.delenv("TAVILY_API_KEY", raising=False)
    tool = TavilySearchTool()
    result = asyncio.run(tool.execute(query="cuaca"))
    assert "API key" in result


def test_tavily_tool_executes_in_thread(monkeypatch):
    captured = {}

    class FakeClient:
        def __init__(self, api_key):
            captured["api_key"] = api_key

        def search(self, **kwargs):
            captured["search_kwargs"] = kwargs
            return {
                "results": [
                    {"title": "Result A", "url": "https://a.test", "content": "Isi A"},
                    {"title": "Result B", "url": "https://b.test", "content": "Isi B"},
                ]
            }

    monkeypatch.setenv("TAVILY_API_KEY", "test-key")
    monkeypatch.setattr("tools.search.TavilyClient", FakeClient)
    tool = TavilySearchTool()
    result = asyncio.run(tool.execute(query="cuaca jakarta"))
    assert captured["api_key"] == "test-key"
    assert captured["search_kwargs"] == {
        "query": "cuaca jakarta",
        "search_depth": "basic",
        "max_results": 3,
    }
    assert "Result A" in result
    assert "https://b.test" in result
