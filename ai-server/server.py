from fastapi import FastAPI
from pydantic import BaseModel
from dotenv import load_dotenv

from services.counseling_service import generate_counseling_answer

load_dotenv()

app = FastAPI()


class ChatRequest(BaseModel):
    message: str


class ChatResponse(BaseModel):
    answer: str


@app.get("/")
def root():
    return {"message": "AI Server Running"}


@app.post("/chat", response_model=ChatResponse)
def chat(req: ChatRequest):
    answer = generate_counseling_answer(req.message)
    return ChatResponse(answer=answer)