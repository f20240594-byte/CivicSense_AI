import os

from langchain_community.vectorstores import Chroma
from langchain_huggingface import HuggingFaceEmbeddings

# Import the loader we just built!
from loader import load_and_chunk_pdf


def create_vector_store(chunks, persist_directory="../data/chroma_db"):
    """Converts text chunks into embeddings and saves them to a local Chroma database."""
    
    print("🧠 Loading the embedding model (this might take a few seconds the first time)...")
    # This is a fast, highly efficient open-source model perfect for basic RAG
    embeddings = HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")
    
    print(f"💾 Saving {len(chunks)} chunks to the vector database...")
    # Create the Chroma vector store and save it to the specified folder
    vector_store = Chroma.from_documents(
        documents=chunks, 
        embedding=embeddings, 
        persist_directory=persist_directory
    )
    
    return vector_store

# Quick test block to verify the pipeline
if __name__ == "__main__":
    current_dir = os.path.dirname(os.path.abspath(__file__))
    test_file = os.path.join(current_dir, "..", "data", "document.pdf")
    db_folder = os.path.join(current_dir, "..", "data", "chroma_db")
    
    try:
        # Step 1: Shred the document
        print("Step 1: Loading and chunking...")
        docs = load_and_chunk_pdf(test_file)
        
        # Step 2: Embed and store
        print("\nStep 2: Embedding...")
        db = create_vector_store(docs, persist_directory=db_folder)
        
        print("\n✅ Success! Your vector database has been built and saved in the data/ folder.")
    except Exception as e:
        print(f"\n❌ Error: {e}")