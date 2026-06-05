from unittest.mock import MagicMock, patch

from utils.embedder import create_vector_store


@patch("utils.embedder.LocalVectorStore")
@patch("utils.embedder.GroqEmbeddings")
def test_create_vector_store(mock_embeddings, mock_store_class):
    fake_store = MagicMock()

    mock_store_class.from_documents.return_value = fake_store

    chunks = ["chunk1", "chunk2"]

    result = create_vector_store(chunks)

    assert result == fake_store

    mock_store_class.from_documents.assert_called_once()
