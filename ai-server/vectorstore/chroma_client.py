import chromadb

# 로컬 디스크 저장
client = chromadb.PersistentClient(
    path="./.chroma" # 벡터DB파일 저장 위치
)

# 상담 기억 컬렉션
memory_collection = client.get_or_create_collection(
    name="counseling_memory" # 상담 기억 저장소 이름
)