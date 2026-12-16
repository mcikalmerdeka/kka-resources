"""Pydantic models for request/response schemas."""
from typing import Literal, Optional

from pydantic import BaseModel, Field

from config import (
    DEFAULT_MAX_OUTPUT_TOKENS,
    DEFAULT_REASONING_EFFORT,
    MAX_OUTPUT_TOKENS_LIMIT,
    MODEL_ID,
)

ReasoningEffort = Literal["none", "low", "medium", "high", "xhigh", "max"]
Language = Literal["id", "en"]


class HistoryMessage(BaseModel):
    role: Literal["user", "assistant"]
    content: str = Field(min_length=1)


class ChatRequest(BaseModel):
    prompt: str = Field(min_length=1)
    max_tokens: int = Field(
        default=DEFAULT_MAX_OUTPUT_TOKENS, ge=1, le=MAX_OUTPUT_TOKENS_LIMIT
    )
    reasoning_effort: ReasoningEffort = DEFAULT_REASONING_EFFORT
    language: Language = "id"
    system_message: Optional[str] = None
    history: Optional[list[HistoryMessage]] = None
    use_search: bool = False


class ChatResponse(BaseModel):
    response: str
    model: str = MODEL_ID
    tokens_used: Optional[dict] = None
