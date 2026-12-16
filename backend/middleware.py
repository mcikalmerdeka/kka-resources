import os
import secrets
import time

from fastapi import Request
from starlette.middleware.base import BaseHTTPMiddleware
from starlette.responses import JSONResponse

from logger import logger


class RateLimitMiddleware(BaseHTTPMiddleware):
    """In-memory sliding-window rate limiting per client IP."""

    def __init__(self, app, throttle_rate: int = 10):
        super().__init__(app)
        self.throttle_rate = throttle_rate
        self.request_log: dict[str, list[float]] = {}

    async def dispatch(self, request: Request, call_next):
        client_ip = request.client.host if request.client else "unknown"
        now = time.time()

        # Clean up entries older than the 60-second window and drop empty IPs.
        self.request_log = {
            ip: active
            for ip, timestamps in self.request_log.items()
            if (active := [ts for ts in timestamps if ts > now - 60])
        }

        ip_history = self.request_log.get(client_ip, [])
        if len(ip_history) >= self.throttle_rate:
            logger.warning("Rate limit exceeded for %s", client_ip)
            return JSONResponse(
                status_code=429,
                content={
                    "detail": "Too many requests. Please try again later."
                },
                headers={"Retry-After": "60"},
            )

        ip_history.append(now)
        self.request_log[client_ip] = ip_history

        start = time.time()
        response = await call_next(request)
        process_time = time.time() - start
        log_dict = {
            "url": request.url.path,
            "method": request.method,
            "process_time": f"{process_time:.4f}s",
            "status_code": response.status_code,
        }
        logger.info(log_dict, extra=log_dict)
        return response


class APIKeyMiddleware(BaseHTTPMiddleware):
    """API key authentication via the X-API-Key header."""

    def __init__(self, app):
        super().__init__(app)
        self.api_key = os.environ.get("API_KEY")
        self.excluded_paths = ["/", "/health", "/docs", "/redoc", "/openapi.json"]

    async def dispatch(self, request: Request, call_next):
        if request.url.path in self.excluded_paths:
            return await call_next(request)

        if not self.api_key:
            logger.warning("API_KEY not configured in environment variables")
            return JSONResponse(
                status_code=500,
                content={
                    "detail": "Server configuration error: API key not set"
                },
            )

        provided_key = request.headers.get("X-API-Key")
        client_ip = request.client.host if request.client else "unknown"
        if not provided_key:
            return JSONResponse(
                status_code=401,
                content={
                    "detail": "Missing API key. Please provide X-API-Key header."
                },
            )

        if not secrets.compare_digest(
            provided_key.encode("utf-8"), self.api_key.encode("utf-8")
        ):
            logger.warning("Invalid API key attempt from %s", client_ip)
            return JSONResponse(
                status_code=403, content={"detail": "Invalid API key"}
            )

        return await call_next(request)
