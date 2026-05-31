from dotenv import load_dotenv
from openai import OpenAI

from utils.prompt_builder import build_system_prompt
from services.rag_service import search_memories
from services.summary_service import create_memory_summary
from services.rag_service import save_memory

load_dotenv()

client = OpenAI()


def generate_counseling_answer(
    message: str,
    recent_messages: list[dict] | None = None,
    user_no: int | None = None,
    session_id: int | None = None,
    lang: str = "ko",
) -> str:
    if recent_messages is None:
        recent_messages = []

    memories = []

    if user_no is not None:
        memories = search_memories(
            user_no=user_no,
            session_id=session_id,
            query=message,
            limit=3,
        )

    system_prompt = build_system_prompt(memories)

    # ← 일본어 지시 추가
    if lang == "jp":
        system_prompt += "\n\nユーザーが日本語で話しかけてきた場合は、必ず日本語で回答してください。"
    else:
        system_prompt += "\n\n사용자가 한국어로 대화할 경우 반드시 한국어로 답변해주세요."

    messages = [
        {"role": "system", "content": system_prompt},
        *recent_messages,
        {"role": "user", "content": message},
    ]

    response = client.chat.completions.create(
        model="gpt-4.1-mini",
        messages=messages,
        temperature=0.3,
    )
    answer = response.choices[0].message.content

    if user_no is not None:
        memory_summary = create_memory_summary(
            recent_messages=recent_messages,
            current_user_message=message,
            ai_answer=answer,
        )

        save_memory(
            user_no=user_no,
            session_id=session_id if session_id is not None else 0,
            text=memory_summary,
        )

    return answer