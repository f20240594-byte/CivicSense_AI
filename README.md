# Document RAG Chatbot 📚

This is a local Retrieval-Augmented Generation (RAG) application built with Streamlit, LangChain, and the Groq API. It allows users to chat intelligently with their PDF documents.

---

## What document did you use and why?
I used a biology textbook focusing on topics like muscle reflex arcs, spindles, and Golgi tendon organs. I chose an academic textbook because it is dense with factual information, making it the perfect stress test to see if the RAG pipeline can accurately retrieve and summarize specific scientific concepts without hallucinating.

## How does your chunking work?
I used LangChain's `RecursiveCharacterTextSplitter` to process the document. 
* **Chunk Size:** 1000 characters
* **Overlap:** 200 characters
* **Separators:** `["\n\n", "\n", ".", " ", ""]`

This strategy ensures that the text is primarily split by paragraphs (`\n\n`) or full sentences (`.`). The 200-character overlap is crucial—it prevents sentences from being cut in half across two chunks, ensuring the LLM always gets full semantic context.

## Which embedding model did you use?
I used **`all-MiniLM-L6-v2`** via `langchain-huggingface`. 
I chose this model because it is a highly efficient, open-source embedding model that runs perfectly on local hardware. The resulting vector embeddings are stored locally using a **ChromaDB** vector store. The LLM used for generation is **Llama-3.3-70b-versatile** via the Groq API.

## How to run locally

**1. Clone the repository and set up the environment**
```bash
git clone <your-fork-url>
cd your-name-rag-app
python3 -m venv .venv
source .venv/bin/activate