from .groq_client import get_groq_client


class GroqEmbeddings:
    """A minimal embeddings wrapper that calls the Groq embeddings API.

    This wrapper provides `embed_documents` and `embed_query` methods compatible
    with common embedding interfaces. The implementation assumes the Groq
    client exposes `embeddings.create(model=..., input=...)` and returns a
    response with `data[i].embedding` for each input. In environments where
    the Groq embeddings API is unavailable, the client will raise an error at
    runtime.
    """

    def __init__(self, model_name: str = "embed-1"):
        self.model_name = model_name
        self.client = get_groq_client()

    def embed_documents(self, texts: list[str]) -> list[list[float]]:
        resp = self.client.embeddings.create(model=self.model_name, input=texts)
        # Expected shape: resp.data is a list of items with an `embedding` field
        return [item.embedding for item in resp.data]

    def embed_query(self, text: str) -> list[float]:
        return self.embed_documents([text])[0]
