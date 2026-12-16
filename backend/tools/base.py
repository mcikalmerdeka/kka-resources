"""Base interface for AI agent tools."""
from abc import ABC, abstractmethod
from typing import Any, Dict


class BaseTool(ABC):
    """Abstract base class for tools exposed to the model."""

    @abstractmethod
    def definition(self) -> Dict[str, Any]:
        """Return the Responses API function tool definition."""
        pass

    @abstractmethod
    async def execute(self, **kwargs: Any) -> str:
        """Execute the tool with the given arguments."""
        pass
