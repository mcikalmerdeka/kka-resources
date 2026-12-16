"""Backend configuration constants for the KKA Lab API."""
from typing import Literal

MODEL_ID = "gpt-6-luna"
ALLOWED_REASONING_EFFORTS = ("none", "low", "medium", "high", "xhigh", "max")
DEFAULT_REASONING_EFFORT = "low"
DEFAULT_MAX_OUTPUT_TOKENS = 2000
MAX_OUTPUT_TOKENS_LIMIT = 8000
ALLOWED_LANGUAGES = ("id", "en")
DEFAULT_LANGUAGE = "id"
OPENAI_RESPONSES_URL = "https://api.openai.com/v1/responses"
HTTP_TIMEOUT_SECONDS = 60.0
MAX_TOOL_ROUNDS = 5

ReasoningEffort = Literal["none", "low", "medium", "high", "xhigh", "max"]
Language = Literal["id", "en"]
