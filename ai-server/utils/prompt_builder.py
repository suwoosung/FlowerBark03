from prompts.counseling_prompt import (
    COUNSELING_PROMPT
)

from prompts.safety_prompt import (
    SAFETY_PROMPT
)

from prompts.memory_prompt import (
    MEMORY_PROMPT
)


def build_system_prompt(
    memories: list[str] | None = None
):

    memories = memories or []

    memory_text = ""

    if memories:
        memory_text = "\n[과거 상담 기억]\n"

        for memory in memories:
            memory_text += f"- {memory}\n"

    return f"""
{COUNSELING_PROMPT}

{SAFETY_PROMPT}

{MEMORY_PROMPT}

{memory_text}
""".strip()