import uuid

from services.embedding_service import (
    create_embedding
)

from vectorstore.chroma_client import (
    memory_collection
)


def save_memory(
    user_no: int,
    session_id: int,
    text: str,
):
    print("[SAVE MEMORY]")
    print(text)

    embedding = create_embedding(text)

    memory_collection.add(
        ids=[str(uuid.uuid4())],

        documents=[text],

        embeddings=[embedding],

        metadatas=[
            {
                "user_no": user_no,
                "session_id": session_id,
            }
        ],
    )


def search_memories(
    user_no: int,
    query: str,
    session_id: int | None = None,
    limit: int = 3,
) -> list[str]:

    query_embedding = create_embedding(query)

    filter_conditions = {"user_no": user_no}
    if session_id is not None:
        filter_conditions["session_id"] = session_id

    results = memory_collection.query(
        query_embeddings=[query_embedding],

        n_results=limit,

        where=filter_conditions,
    )

    print("[SEARCH QUERY]")
    print(query)

    print("[SEARCH RESULTS]")
    print(results["documents"][0])

    return results["documents"][0]