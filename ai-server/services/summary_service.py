from openai import OpenAI
from dotenv import load_dotenv

load_dotenv()

client = OpenAI()


def create_memory_summary(
    recent_messages: list[dict],
    current_user_message: str,
    ai_answer: str,
) -> str:
    conversation_text = ""

    for msg in recent_messages:
        role = "사용자" if msg["role"] == "user" else "AI"
        conversation_text += f"{role}: {msg['content']}\n"

    conversation_text += f"사용자: {current_user_message}\n"
    conversation_text += f"AI: {ai_answer}\n"

    response = client.chat.completions.create(
        model="gpt-4.1-mini",
        messages=[
            {
                "role": "system",
                "content": """
너는 상담 대화를 장기 기억용 메모로 요약한다.

규칙:
- 1~2문장으로 요약한다.
- 사용자가 반복적으로 언급한 문제, 감정, 생활상 단서를 중심으로 쓴다.
- 진단하지 않는다.
- 사용자가 말하지 않은 사실을 추가하지 않는다.
- 다음 상담에서 참고할 수 있는 내용만 남긴다.
""",
            },
            {
                "role": "user",
                "content": conversation_text,
            },
        ],
        temperature=0.2,
    )

    return response.choices[0].message.content.strip()