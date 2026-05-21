from dotenv import load_dotenv
from openai import OpenAI
from utils.prompt_builder import build_system_prompt

load_dotenv()

client = OpenAI()

def generate_counseling_answer(
    message: str,
    recent_messages: list[dict] | None = None,
    memories: list[str] | None = None,
) -> str:
    if recent_messages is None:
        recent_messages = []

    if memories is None:
        memories = []

    system_prompt = build_system_prompt(memories)

    messages = [
        {"role": "system", "content": system_prompt},
        *recent_messages,
        {"role": "user", "content": message},
    ]

    response = client.chat.completions.create(
        model="gpt-4.1-mini",
        messages=messages,
        temperature=0.6,
    )

    return response.choices[0].message.content