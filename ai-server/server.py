from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
from deep_translator import GoogleTranslator

from services.counseling_service import generate_counseling_answer

load_dotenv()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ChatMessage(BaseModel):
    role: str
    content: str


class ChatRequest(BaseModel):
    message: str
    user_no: int | None = None
    recent_messages: list[ChatMessage] = []
    lang: str = "ko"  # ← 추가


class ChatResponse(BaseModel):
    answer: str


class TranslateRequest(BaseModel):
    text: str
    src: str
    target: str


class TranslateResponse(BaseModel):
    translatedText: str


@app.get("/")
def root():
    return {"message": "AI Server Running"}


@app.post("/chat", response_model=ChatResponse)
def chat(req: ChatRequest):

    print("user_no:", req.user_no)
    print("lang:", req.lang)
    print("==== recent_messages ====")
    print(req.recent_messages)

    recent_messages = [
        {"role": msg.role, "content": msg.content}
        for msg in req.recent_messages
    ]

    answer = generate_counseling_answer(
        message=req.message,
        recent_messages=recent_messages,
        user_no=req.user_no,
        lang=req.lang,  # ← 추가
    )

    return ChatResponse(answer=answer)


@app.post("/translate", response_model=TranslateResponse)
def translate(req: TranslateRequest):
    try:
        result = GoogleTranslator(
            source=req.src,
            target=req.target
        ).translate(req.text)
        return TranslateResponse(translatedText=result)
    except Exception as e:
        print("[번역 오류]", e)
        return TranslateResponse(translatedText=req.text)