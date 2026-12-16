"""
KKA Resources Backend
Educational LLM Proxy for Indonesian Curriculum (Phase C-F: Kelas 5-12)
"""
import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from config import MODEL_ID
from middleware import APIKeyMiddleware, RateLimitMiddleware
from routers import chat


def create_app() -> FastAPI:
    """Create and configure the FastAPI application."""
    app = FastAPI(
        title="KKA Resources Backend",
        description="Educational LLM Proxy for Indonesian AI Education Curriculum",
        version="1.0.0",
    )

    app.include_router(chat.router)

    # Middleware executes in reverse order of addition (last added = first executed).
    app.add_middleware(RateLimitMiddleware, throttle_rate=10)
    app.add_middleware(APIKeyMiddleware)
    app.add_middleware(
        CORSMiddleware,
        allow_origins=["*"],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    @app.get("/", tags=["root"])
    async def root():
        """Root endpoint with API information."""
        return {
            "status": "KKA Resources Backend is running",
            "purpose": "AI Education Curriculum - Indonesia (Phase C-F: Kelas 5-12)",
            "available_endpoints": [
                "/chat",
                "/chat/elementary",
                "/chat/middle",
                "/chat/highschool",
            ],
            "model": MODEL_ID,
            "version": app.version,
        }

    @app.get("/health", tags=["health"])
    async def health_check():
        """Health check endpoint to verify API configuration."""
        openai_configured = bool(os.environ.get("OPENAI_API_KEY"))
        api_key_configured = bool(os.environ.get("API_KEY"))
        tavily_configured = bool(os.environ.get("TAVILY_API_KEY"))
        return {
            "openai_configured": openai_configured,
            "api_key_configured": api_key_configured,
            "tavily_configured": tavily_configured,
            "model": MODEL_ID,
            "status": (
                "healthy"
                if (openai_configured and api_key_configured)
                else "missing_configuration"
            ),
        }

    return app


app = create_app()
