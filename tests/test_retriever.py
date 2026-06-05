from unittest.mock import MagicMock, patch

from utils.retriever import retrieve_context


@patch("utils.retriever.LocalVectorStore")
@patch("utils.retriever.GroqEmbeddings")
def test_retrieve_context(mock_embeddings, mock_store_class):
    fake_results = ["doc1", "doc2"]

    mock_store = MagicMock()
    mock_store.similarity_search.return_value = fake_results
    mock_store_class.return_value = mock_store

    result = retrieve_context("test query", k=2)

    assert result == fake_results
    mock_store.similarity_search.assert_called_once_with("test query", k=2)
