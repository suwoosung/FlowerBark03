from pydantic import BaseModel


class ChatMessage(BaseModel):
    role: str
    content: str


class ChatRequest(BaseModel):
    message: str
    user_no: int | None = None
    session_id: int | None = None
    recent_messages: list[ChatMessage] = []
    lang: str = "ko"


class ChatResponse(BaseModel):
    answer: str
