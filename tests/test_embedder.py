from unittest.mock import MagicMock, patch

from utils.embedder import create_vector_store


@patch("utils.embedder.Chroma")
@patch("utils.embedder.HuggingFaceEmbeddings")
def test_create_vector_store(mock_embeddings, mock_chroma):
    fake_store = MagicMock()

    mock_chroma.from_documents.return_value = fake_store

    chunks = ["chunk1", "chunk2"]

    result = create_vector_store(chunks)

    assert result == fake_store

    mock_chroma.from_documents.assert_called_once()
