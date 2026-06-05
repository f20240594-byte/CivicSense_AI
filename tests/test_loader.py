import pytest

from utils.loader import load_and_chunk_pdf


def test_load_and_chunk_pdf_missing_file():
    with pytest.raises(FileNotFoundError):
        load_and_chunk_pdf("does_not_exist.pdf")
