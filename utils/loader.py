import os

from langchain_community.document_loaders import PyMuPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter


def load_and_chunk_pdf(file_path):
    """Loads a PDF and splits it into semantic chunks."""
    
    # 1. Safety check
    if not os.path.exists(file_path):
        raise FileNotFoundError(f"Oops! Couldn't find {file_path}. Did you put a PDF in the data/ folder?")
        
    # 2. Load the raw document
    loader = PyMuPDFLoader(file_path)
    pages = loader.load()
    
    # 3. Configure the shredder
    text_splitter = RecursiveCharacterTextSplitter(
        chunk_size=1000,
        chunk_overlap=200,
        # This tells it to try splitting by double line breaks (paragraphs) first, 
        # then single lines, then periods, to keep semantic meaning intact.
        separators=["\n\n", "\n", ".", " ", ""] 
    )
    
    # 4. Chop the pages into chunks
    chunks = text_splitter.split_documents(pages)
    return chunks

# Quick test block to verify it works
if __name__ == "__main__":
    # Get the absolute path to the directory where this script lives (utils/)
    current_dir = os.path.dirname(os.path.abspath(__file__))
    
    # Safely build the path: utils -> up one level -> data -> document.pdf
    test_file = os.path.join(current_dir, "..", "data", "document.pdf")
    
    try:
        docs = load_and_chunk_pdf(test_file)
        print(f"✅ Success! Shredded the PDF into {len(docs)} chunks.")
        print("-" * 40)
        print(f"Here is a sneak peek at Chunk #1:\n\n{docs[0].page_content[:300]}...")
    except Exception as e:
        print(f"❌ Error: {e}")