import os
import pickle
from dataclasses import dataclass, field
from math import sqrt
from pathlib import Path
from typing import Any

STORE_FILENAME = "vector_store.pkl"


@dataclass
class LocalDocument:
    page_content: str
    metadata: dict[str, Any] = field(default_factory=dict)


class LocalVectorStore:
    def __init__(self, persist_directory: str, embedding_function: Any):
        self.persist_directory = os.fspath(persist_directory)
        self.embedding_function = embedding_function

    @classmethod
    def from_documents(cls, documents: list[Any], embedding: Any, persist_directory: str):
        os.makedirs(persist_directory, exist_ok=True)
        texts = [doc.page_content for doc in documents]
        vectors = embedding.embed_documents(texts)

        payload = {
            "documents": [
                {
                    "page_content": doc.page_content,
                    "metadata": getattr(doc, "metadata", {}),
                }
                for doc in documents
            ],
            "embeddings": vectors,
        }

        store_path = cls._get_store_path(persist_directory)
        with open(store_path, "wb") as store_file:
            pickle.dump(payload, store_file)

        return cls(persist_directory=persist_directory, embedding_function=embedding)

    def similarity_search(self, query: str, k: int = 3) -> list[LocalDocument]:
        store_path = self._get_store_path(self.persist_directory)
        if not os.path.exists(store_path):
            raise FileNotFoundError(
                f"No vector store found at {store_path}. Did you run embedder.py first?"
            )

        with open(store_path, "rb") as store_file:
            payload = pickle.load(store_file)

        documents = payload["documents"]
        embeddings = payload["embeddings"]
        query_vector = self.embedding_function.embed_query(query)

        scores = [self._cosine_similarity(query_vector, vec) for vec in embeddings]
        ranked_indices = sorted(range(len(scores)), key=lambda i: scores[i], reverse=True)
        top_indices = ranked_indices[:k]

        return [LocalDocument(**documents[idx]) for idx in top_indices]

    @staticmethod
    def _get_store_path(persist_directory: str) -> str:
        return str(Path(persist_directory) / STORE_FILENAME)

    @staticmethod
    def _cosine_similarity(a: list[float], b: list[float]) -> float:
        numerator = sum(x * y for x, y in zip(a, b, strict=False))
        sum_a = sum(x * x for x in a)
        sum_b = sum(y * y for y in b)
        if sum_a == 0 or sum_b == 0:
            return 0.0
        return numerator / (sqrt(sum_a) * sqrt(sum_b))
