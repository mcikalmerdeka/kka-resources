"""Tavily web-search tool implementation using Responses API tool shape."""
import asyncio
import os
from typing import Any, Dict

from tavily import TavilyClient

from logger import logger
from .base import BaseTool


class TavilySearchTool(BaseTool):
    def __init__(self):
        api_key = os.environ.get("TAVILY_API_KEY")
        if not api_key:
            logger.warning("TAVILY_API_KEY not found in environment variables")
            self.client = None
        else:
            self.client = TavilyClient(api_key=api_key)

    def definition(self) -> Dict[str, Any]:
        return {
            "type": "function",
            "name": "web_search",
            "description": (
                "Search the web for current information, news, or specific topics "
                "using Tavily. Use this when the answer depends on recent or "
                "verifiable web sources."
            ),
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

    async def execute(self, query: str = "", **_: Any) -> str:
        if not self.client:
            return "Error: Tavily API key is not configured. Please check backend logs."

        try:
            response = await asyncio.to_thread(
                self.client.search,
                query=query,
                search_depth="basic",
                max_results=3,
            )
            results = []
            for result in response.get("results", []):
                results.append(
                    f"Title: {result.get('title', '')}\n"
                    f"URL: {result.get('url', '')}\n"
                    f"Content: {result.get('content', '')}\n"
                )
            return "\n---\n".join(results) if results else "No results found."
        except Exception as exc:  # pragma: no cover - defensive network boundary
            logger.exception("Tavily search failed")
            return f"Error performing search: {exc}"
