from dotenv import load_dotenv
from openai import OpenAI
from prompts.counseling_prompt import SYSTEM_PROMPT

load_dotenv()

client = OpenAI()

def generate_counseling_answer(message: str) -> str:
    response = client.chat.completions.create(
        model="gpt-4.1-mini",
        messages=[
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": message},
        ],
    )

    return response.choices[0].message.content