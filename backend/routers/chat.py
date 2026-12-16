"""Chat router: educational LLM endpoints backed by the Responses API."""
from fastapi import APIRouter

from models import ChatRequest, ChatResponse
from prompts.prompts import get_system_prompt
from services.chat_service import run_chat

router = APIRouter(
    prefix="/chat",
    tags=["chat"],
    responses={404: {"description": "Not found"}},
)


def _level_instructions(level: str, request: ChatRequest) -> str:
    return request.system_message or get_system_prompt(level, request.language)


@router.post("", response_model=ChatResponse, summary="Main chat endpoint")
async def chat(chat_request: ChatRequest) -> ChatResponse:
    """General chat endpoint using gpt-6-luna with selectable thinking effort."""
    return await run_chat(chat_request, instructions=chat_request.system_message or None)


@router.post(
    "/elementary",
    response_model=ChatResponse,
    summary="Elementary school chat (Kelas 5-6 SD)",
)
async def chat_elementary(request: ChatRequest) -> ChatResponse:
    return await run_chat(
        request, instructions=_level_instructions("elementary", request)
    )


@router.post(
    "/middle",
    response_model=ChatResponse,
    summary="Middle school chat (Kelas 7-9 SMP)",
)
async def chat_middle(request: ChatRequest) -> ChatResponse:
    return await run_chat(request, instructions=_level_instructions("middle", request))


@router.post(
    "/highschool",
    response_model=ChatResponse,
    summary="High school chat (Kelas 10-12 SMA/SMK)",
)
async def chat_highschool(request: ChatRequest) -> ChatResponse:
    return await run_chat(
        request, instructions=_level_instructions("highschool", request)
    )
