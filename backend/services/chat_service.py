"""OpenAI Responses API chat service with Tavily function calling."""
import json
import os
from typing import Any

import httpx
from fastapi import HTTPException

from config import (
    HTTP_TIMEOUT_SECONDS,
    MAX_TOOL_ROUNDS,
    MODEL_ID,
    OPENAI_RESPONSES_URL,
)
from logger import logger
from models import ChatRequest, ChatResponse
from tools.search import TavilySearchTool


def create_http_client() -> httpx.AsyncClient:
    """Create the async HTTP client used for OpenAI requests."""
    return httpx.AsyncClient(timeout=HTTP_TIMEOUT_SECONDS)


def _build_input_items(request: ChatRequest) -> list[dict[str, Any]]:
    items: list[dict[str, Any]] = []
    if request.history:
        for message in request.history:
            items.append({"role": message.role, "content": message.content})
    items.append({"role": "user", "content": request.prompt})
    return items


def _extract_output_text(output: list[dict[str, Any]]) -> str:
    parts: list[str] = []
    for item in output:
        if item.get("type") != "message":
            continue
        for content in item.get("content") or []:
            if content.get("type") == "output_text" and content.get("text"):
                parts.append(str(content["text"]))
    return "".join(parts)


def _extract_usage(usage: dict[str, Any] | None) -> dict[str, int]:
    usage = usage or {}
    details = usage.get("output_tokens_details") or {}
    return {
        "prompt": int(usage.get("input_tokens") or 0),
        "completion": int(usage.get("output_tokens") or 0),
        "total": int(usage.get("total_tokens") or 0),
        "reasoning": int(details.get("reasoning_tokens") or 0),
    }


def _parse_upstream_error_message(response: httpx.Response) -> str | None:
    try:
        parsed = response.json()
        if isinstance(parsed, dict):
            error = parsed.get("error")
            if isinstance(error, dict) and error.get("message"):
                return str(error["message"])
            if isinstance(error, str):
                return error
    except ValueError:
        pass
    return None


async def _execute_tool_call(
    call: dict[str, Any], search_tool: TavilySearchTool | None
) -> str:
    name = call.get("name")
    if name != "web_search" or search_tool is None:
        return f"Error: unknown tool '{name}'."
    raw_arguments = call.get("arguments") or "{}"
    try:
        arguments = json.loads(raw_arguments)
    except (json.JSONDecodeError, TypeError):
        return "Error: could not parse tool arguments as JSON."
    if (
        not isinstance(arguments, dict)
        or not isinstance(arguments.get("query"), str)
        or not arguments["query"].strip()
    ):
        return "Error: web_search requires a non-empty 'query' string."
    return await search_tool.execute(query=arguments["query"])


async def run_chat(
    request: ChatRequest, *, instructions: str | None = None
) -> ChatResponse:
    """Run a stateless Responses API request, optionally using Tavily search."""
    api_key = os.environ.get("OPENAI_API_KEY")
    if not api_key:
        raise HTTPException(status_code=500, detail="OpenAI API key not configured")

    input_items = _build_input_items(request)
    payload: dict[str, Any] = {
        "model": MODEL_ID,
        "input": input_items,
        "reasoning": {"effort": request.reasoning_effort},
        "max_output_tokens": request.max_tokens,
        "store": False,
    }
    effective_instructions = (
        instructions if instructions is not None else request.system_message
    )
    if effective_instructions:
        payload["instructions"] = effective_instructions

    search_tool: TavilySearchTool | None = None
    if request.use_search:
        search_tool = TavilySearchTool()
        payload["tools"] = [search_tool.definition()]
        payload["tool_choice"] = "auto"

    headers = {
        "Authorization": f"Bearer {api_key}",
        "Content-Type": "application/json",
    }

    totals = {"prompt": 0, "completion": 0, "total": 0, "reasoning": 0}
    tool_rounds = 0
    final_data: dict[str, Any] | None = None
    final_text = ""

    try:
        async with create_http_client() as client:
            while True:
                response = await client.post(
                    OPENAI_RESPONSES_URL, headers=headers, json=payload
                )
                if response.status_code != 200:
                    parsed_message = _parse_upstream_error_message(response)
                    logger.error(
                        "OpenAI Responses API error: %s - %s",
                        response.status_code,
                        response.text,
                    )
                    if 400 <= response.status_code < 500:
                        client_detail = (
                            parsed_message
                            or f"AI service rejected the request (HTTP {response.status_code})."
                        )
                        raise HTTPException(
                            status_code=response.status_code,
                            detail=f"AI service error: {client_detail}",
                        )
                    raise HTTPException(
                        status_code=502,
                        detail="The AI service is temporarily unavailable. Please try again.",
                    )

                data = response.json()
                usage = _extract_usage(data.get("usage"))
                for key in totals:
                    totals[key] += usage[key]

                output = data.get("output") or []
                input_items.extend(output)
                function_calls = [
                    item for item in output if item.get("type") == "function_call"
                ]

                if not function_calls:
                    final_data = data
                    final_text = _extract_output_text(output)
                    break

                if tool_rounds >= MAX_TOOL_ROUNDS:
                    raise HTTPException(
                        status_code=502,
                        detail="The model requested too many tool calls. Please try again.",
                    )
                tool_rounds += 1

                for call in function_calls:
                    result = await _execute_tool_call(call, search_tool)
                    input_items.append(
                        {
                            "type": "function_call_output",
                            "call_id": call.get("call_id", ""),
                            "output": result,
                        }
                    )
                payload["input"] = input_items
    except HTTPException:
        raise
    except httpx.TimeoutException:
        logger.warning("OpenAI Responses API request timed out")
        raise HTTPException(
            status_code=504,
            detail=(
                "The AI service timed out. Please try again or lower the thinking effort."
            ),
        )
    except httpx.HTTPError as exc:
        logger.warning("Could not reach OpenAI Responses API: %s", exc)
        raise HTTPException(
            status_code=502,
            detail="Could not reach the AI service. Please try again.",
        )
    except ValueError as exc:
        logger.exception("Invalid JSON response from OpenAI: %s", exc)
        raise HTTPException(
            status_code=502,
            detail="The AI service returned an invalid response.",
        )

    if final_data and final_data.get("status") == "incomplete":
        if final_text:
            return ChatResponse(
                response=final_text, model=MODEL_ID, tokens_used=totals
            )
        reason = (final_data.get("incomplete_details") or {}).get("reason")
        if reason == "max_output_tokens":
            raise HTTPException(
                status_code=502,
                detail=(
                    "The model ran out of output tokens while thinking. "
                    "Try a lower thinking effort or a larger max_tokens value."
                ),
            )
        raise HTTPException(
            status_code=502,
            detail="The model response was incomplete. Please try again.",
        )

    if not final_text:
        raise HTTPException(
            status_code=502, detail="The model returned an empty response."
        )

    return ChatResponse(response=final_text, model=MODEL_ID, tokens_used=totals)
