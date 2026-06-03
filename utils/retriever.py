import os

from langchain_community.vectorstores import Chroma
from langchain_huggingface import HuggingFaceEmbeddings


def retrieve_context(query, k=3, persist_directory="../data/chroma_db"):
    """
    Loads the vector database and retrieves the top-k most relevant chunks for a query.
    """
    
    # 1. Load the exact same embedding model used to build the DB
    embeddings = HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")
    
    # 2. Connect to the existing Chroma database on your hard drive
    vector_store = Chroma(
        persist_directory=persist_directory, 
        embedding_function=embeddings
    )
    
    # 3. Perform a mathematical similarity search to find the best matches
    results = vector_store.similarity_search(query, k=k)
    
    return results

# Quick test block to verify the search engine works
if __name__ == "__main__":
    current_dir = os.path.dirname(os.path.abspath(__file__))
    db_folder = os.path.join(current_dir, "..", "data", "chroma_db")
    
    # A test query (feel free to change this to something specific to your PDF)
    test_query = "What does the document say about Nociceptors?"
    
    try:
        print(f"🔍 Searching database for: '{test_query}'...\n")
        
        # Ask for the top 2 most relevant chunks
        matched_chunks = retrieve_context(test_query, k=2, persist_directory=db_folder)
        
        print(f"✅ Success! Found {len(matched_chunks)} relevant chunks.\n")
        
        # Print a preview of the results
        for i, chunk in enumerate(matched_chunks, start=1):
            print(f"--- Top Match #{i} ---")
            # Print the first 300 characters of the matched chunk
            print(f"{chunk.page_content[:300]}...\n")
            
    except Exception as e:
        print(f"❌ Error: {e}")
        print("Did you make sure to run embedder.py first to build the database?")