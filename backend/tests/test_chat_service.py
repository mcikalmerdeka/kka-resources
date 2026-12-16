"""Tests for the Responses API chat service and Tavily tool loop."""
import json
from typing import Any

import httpx
import pytest
from fastapi import HTTPException

from models import ChatRequest
from services import chat_service
from services.chat_service import run_chat


def response_body(
    text: str | None = "Halo!",
    *,
    status: str = "completed",
    usage: dict | None = None,
    extra_output: list[dict] | None = None,
    incomplete_reason: str | None = None,
) -> dict[str, Any]:
    output: list[dict] = list(extra_output or [])
    if text is not None:
        output.append(
            {
                "type": "message",
                "content": [{"type": "output_text", "text": text}],
            }
        )
    body: dict[str, Any] = {
        "status": status,
        "output": output,
        "usage": usage
        or {
            "input_tokens": 10,
            "output_tokens": 20,
            "total_tokens": 30,
            "output_tokens_details": {"reasoning_tokens": 7},
        },
    }
    if incomplete_reason:
        body["incomplete_details"] = {"reason": incomplete_reason}
    return body


def build_client(monkeypatch, responses):
    """Install a MockTransport client and capture requests.

    `responses` is a list of dicts (JSON body), httpx.Response objects, or
    exceptions to raise. The last response is reused if more calls occur.
    """
    requests: list[dict[str, Any]] = []
    queue = list(responses)

    def handler(request: httpx.Request) -> httpx.Response:
        payload = json.loads(request.content.decode())
        requests.append(
            {
                "url": str(request.url),
                "headers": dict(request.headers),
                "json": payload,
            }
        )
        item = queue.pop(0) if len(queue) > 1 else queue[0]
        if isinstance(item, Exception):
            raise item
        if isinstance(item, httpx.Response):
            return item
        return httpx.Response(200, json=item)

    def factory() -> httpx.AsyncClient:
        return httpx.AsyncClient(transport=httpx.MockTransport(handler))

    monkeypatch.setattr(chat_service, "create_http_client", factory)
    return requests


@pytest.fixture(autouse=True)
def openai_key(monkeypatch):
    monkeypatch.setenv("OPENAI_API_KEY", "test-openai-key")


@pytest.mark.asyncio
async def test_default_request_shape(monkeypatch):
    requests = build_client(monkeypatch, [response_body("Halo dari Luna")])

    result = await run_chat(
        ChatRequest(
            prompt="Apa kabar?",
            history=[
                {"role": "user", "content": "Halo"},
                {"role": "assistant", "content": "Hai"},
            ],
        )
    )

    assert result.response == "Halo dari Luna"
    assert result.model == "gpt-6-luna"
    assert result.tokens_used == {
        "prompt": 10,
        "completion": 20,
        "total": 30,
        "reasoning": 7,
    }
    assert len(requests) == 1
    req = requests[0]
    assert req["url"].endswith("/v1/responses")
    assert req["headers"]["authorization"] == "Bearer test-openai-key"
    payload = req["json"]
    assert payload["model"] == "gpt-6-luna"
    assert payload["store"] is False
    assert payload["reasoning"] == {"effort": "low"}
    assert payload["max_output_tokens"] == 2000
    assert payload["input"] == [
        {"role": "user", "content": "Halo"},
        {"role": "assistant", "content": "Hai"},
        {"role": "user", "content": "Apa kabar?"},
    ]
    assert "instructions" not in payload
    assert "temperature" not in payload
    assert "tools" not in payload


@pytest.mark.asyncio
async def test_instructions_and_custom_system_message(monkeypatch):
    requests = build_client(monkeypatch, [response_body()])

    await run_chat(ChatRequest(prompt="Hi", system_message="Be a pirate."))
    assert requests[0]["json"]["instructions"] == "Be a pirate."

    build_client(monkeypatch, [response_body()])
    await run_chat(
        ChatRequest(prompt="Hi", system_message="ignored"),
        instructions="Level prompt",
    )
    # requests list is local to the second build_client call; verify via a fresh capture
    requests2 = build_client(monkeypatch, [response_body()])
    await run_chat(ChatRequest(prompt="Hi"), instructions="Override")
    assert requests2[0]["json"]["instructions"] == "Override"


@pytest.mark.asyncio
@pytest.mark.parametrize(
    "effort", ["none", "low", "medium", "high", "xhigh", "max"]
)
async def test_effort_propagates(monkeypatch, effort):
    requests = build_client(monkeypatch, [response_body()])
    await run_chat(ChatRequest(prompt="Think", reasoning_effort=effort))
    assert requests[0]["json"]["reasoning"] == {"effort": effort}


@pytest.mark.asyncio
async def test_parses_multiple_output_text_parts_and_missing_reasoning(monkeypatch):
    build_client(
        monkeypatch,
        [
            {
                "status": "completed",
                "output": [
                    {
                        "type": "reasoning",
                        "summary": [],
                    },
                    {
                        "type": "message",
                        "content": [
                            {"type": "output_text", "text": "Part one "},
                            {"type": "output_text", "text": "part two."},
                        ],
                    },
                ],
                "usage": {
                    "input_tokens": 3,
                    "output_tokens": 4,
                    "total_tokens": 7,
                },
            }
        ],
    )
    result = await run_chat(ChatRequest(prompt="Hi"))
    assert result.response == "Part one part two."
    assert result.tokens_used == {
        "prompt": 3,
        "completion": 4,
        "total": 7,
        "reasoning": 0,
    }


@pytest.mark.asyncio
async def test_search_tool_loop_preserves_items_and_effort(monkeypatch):
    reasoning_item = {"type": "reasoning", "id": "rs_1", "summary": []}
    function_call_item = {
        "type": "function_call",
        "id": "fc_1",
        "call_id": "call_1",
        "name": "web_search",
        "arguments": '{"query": "cuaca jakarta"}',
    }
    calls: list[str] = []

    async def fake_execute(self, query: str = "", **kwargs):
        calls.append(query)
        return "RESULT: cerah 32C"

    monkeypatch.setattr(
        "tools.search.TavilySearchTool.execute", fake_execute
    )
    requests = build_client(
        monkeypatch,
        [
            {
                "status": "completed",
                "output": [reasoning_item, function_call_item],
                "usage": {
                    "input_tokens": 10,
                    "output_tokens": 5,
                    "total_tokens": 15,
                    "output_tokens_details": {"reasoning_tokens": 3},
                },
            },
            response_body(
                "Hari ini cerah.",
                usage={
                    "input_tokens": 20,
                    "output_tokens": 8,
                    "total_tokens": 28,
                    "output_tokens_details": {"reasoning_tokens": 2},
                },
            ),
        ],
    )

    result = await run_chat(
        ChatRequest(
            prompt="Cuaca Jakarta?",
            reasoning_effort="high",
            use_search=True,
            language="id",
        ),
        instructions="Guru helpful",
    )

    assert result.response == "Hari ini cerah."
    assert calls == ["cuaca jakarta"]
    assert result.tokens_used == {
        "prompt": 30,
        "completion": 13,
        "total": 43,
        "reasoning": 5,
    }
    assert len(requests) == 2
    first, second = (r["json"] for r in requests)
    assert first["reasoning"] == {"effort": "high"}
    assert first["instructions"] == "Guru helpful"
    assert first["tools"] == [
        {
            "type": "function",
            "name": "web_search",
            "description": first["tools"][0]["description"],
            "strict": True,
            "parameters": {
                "type": "object",
                "properties": {
                    "query": {
                        "type": "string",
                        "description": "The search query to find information about.",
                    }
                },
                "required": ["query"],
                "additionalProperties": False,
            },
        }
    ]
    assert first["tool_choice"] == "auto"
    assert second["reasoning"] == {"effort": "high"}
    assert second["instructions"] == "Guru helpful"
    assert second["tools"] == first["tools"]
    second_input = second["input"]
    assert second_input[:2] == [
        {"role": "user", "content": "Cuaca Jakarta?"},
        reasoning_item,
    ]
    assert function_call_item in second_input
    assert second_input[-1] == {
        "type": "function_call_output",
        "call_id": "call_1",
        "output": "RESULT: cerah 32C",
    }


@pytest.mark.asyncio
@pytest.mark.parametrize(
    "bad_call",
    [
        {
            "type": "function_call",
            "id": "fc_bad",
            "call_id": "call_bad",
            "name": "web_search",
            "arguments": "{not json",
        },
        {
            "type": "function_call",
            "id": "fc_unknown",
            "call_id": "call_unknown",
            "name": "delete_everything",
            "arguments": '{"query":"x"}',
        },
    ],
)
async def test_tool_errors_are_returned_to_model(monkeypatch, bad_call):
    requests = build_client(
        monkeypatch,
        [
            {
                "status": "completed",
                "output": [bad_call],
                "usage": {"input_tokens": 1, "output_tokens": 1, "total_tokens": 2},
            },
            response_body("Recovered"),
        ],
    )
    result = await run_chat(ChatRequest(prompt="Hi", use_search=True))
    assert result.response == "Recovered"
    assert len(requests) == 2
    tool_output = requests[1]["json"]["input"][-1]
    assert tool_output["type"] == "function_call_output"
    assert tool_output["call_id"] == bad_call["call_id"]
    assert isinstance(tool_output["output"], str)
    assert tool_output["output"]


@pytest.mark.asyncio
async def test_tool_round_limit_raises_502(monkeypatch):
    call = {
        "type": "function_call",
        "id": "fc",
        "call_id": "call_loop",
        "name": "web_search",
        "arguments": '{"query":"x"}',
    }
    body = {
        "status": "completed",
        "output": [call],
        "usage": {"input_tokens": 1, "output_tokens": 1, "total_tokens": 2},
    }

    async def fake_execute(self, query: str = "", **kwargs):
        return "ok"

    monkeypatch.setattr("tools.search.TavilySearchTool.execute", fake_execute)
    requests = build_client(monkeypatch, [body, body, body, body, body, body])
    with pytest.raises(HTTPException) as exc:
        await run_chat(ChatRequest(prompt="Hi", use_search=True))
    assert exc.value.status_code == 502
    assert len(requests) == 6


@pytest.mark.asyncio
async def test_upstream_4xx_detail_is_sanitized(monkeypatch):
    build_client(
        monkeypatch,
        [httpx.Response(400, json={"error": {"message": "bad effort"}})],
    )
    with pytest.raises(HTTPException) as exc:
        await run_chat(ChatRequest(prompt="Hi"))
    assert exc.value.status_code == 400
    assert "bad effort" in exc.value.detail


@pytest.mark.asyncio
async def test_upstream_4xx_without_json_message_is_sanitized(monkeypatch):
    build_client(
        monkeypatch,
        [httpx.Response(400, text="<html>secret internal proxy stack</html>")],
    )
    with pytest.raises(HTTPException) as exc:
        await run_chat(ChatRequest(prompt="Hi"))
    assert exc.value.status_code == 400
    assert "secret internal proxy stack" not in exc.value.detail
    assert "<html>" not in exc.value.detail


@pytest.mark.asyncio
async def test_upstream_5xx_maps_to_502(monkeypatch):
    build_client(monkeypatch, [httpx.Response(500, text="boom")])
    with pytest.raises(HTTPException) as exc:
        await run_chat(ChatRequest(prompt="Hi"))
    assert exc.value.status_code == 502
    assert "boom" not in exc.value.detail


@pytest.mark.asyncio
async def test_timeout_maps_to_504(monkeypatch):
    build_client(monkeypatch, [httpx.ReadTimeout("slow")])
    with pytest.raises(HTTPException) as exc:
        await run_chat(ChatRequest(prompt="Hi"))
    assert exc.value.status_code == 504


@pytest.mark.asyncio
async def test_network_error_maps_to_502(monkeypatch):
    build_client(monkeypatch, [httpx.ConnectError("offline")])
    with pytest.raises(HTTPException) as exc:
        await run_chat(ChatRequest(prompt="Hi"))
    assert exc.value.status_code == 502


@pytest.mark.asyncio
async def test_incomplete_with_partial_text_returns_text(monkeypatch):
    build_client(
        monkeypatch,
        [
            response_body(
                "Partial answer",
                status="incomplete",
                incomplete_reason="max_output_tokens",
            )
        ],
    )
    result = await run_chat(ChatRequest(prompt="Hi"))
    assert result.response == "Partial answer"


@pytest.mark.asyncio
async def test_incomplete_without_text_raises_502(monkeypatch):
    build_client(
        monkeypatch,
        [
            response_body(
                None,
                status="incomplete",
                incomplete_reason="max_output_tokens",
            )
        ],
    )
    with pytest.raises(HTTPException) as exc:
        await run_chat(ChatRequest(prompt="Hi"))
    assert exc.value.status_code == 502
    assert "tokens" in exc.value.detail.lower()
    assert "effort" in exc.value.detail.lower()


@pytest.mark.asyncio
async def test_empty_output_raises_502(monkeypatch):
    build_client(monkeypatch, [response_body(None, status="completed")])
    with pytest.raises(HTTPException) as exc:
        await run_chat(ChatRequest(prompt="Hi"))
    assert exc.value.status_code == 502


@pytest.mark.asyncio
async def test_missing_openai_key_raises_500(monkeypatch):
    monkeypatch.delenv("OPENAI_API_KEY", raising=False)
    with pytest.raises(HTTPException) as exc:
        await run_chat(ChatRequest(prompt="Hi"))
    assert exc.value.status_code == 500
