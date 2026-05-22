from prompts.counseling_prompt import COUNSELING_PROMPT
from prompts.safety_prompt import SAFETY_PROMPT
from prompts.memory_prompt import MEMORY_PROMPT

def build_system_prompt(memories: list[str] | None = None) -> str:
    memories = memories or []

    print("[PROMPT MEMORIES]")
    print(memories)

    memory_text = ""
    if memories:
        memory_text = "\n[과거 상담 기억]\n" + "\n".join(
            f"- {memory}" for memory in memories
        )

    return f"""
{COUNSELING_PROMPT}

{SAFETY_PROMPT}

{MEMORY_PROMPT}
{memory_text}
""".strip()