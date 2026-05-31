from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from ollama import chat

# Import your custom search engine
from utils.retriever import retrieve_context

app = FastAPI()

# Allow your HTML frontend to talk to this API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_methods=["*"],
    allow_headers=["*"],
)

# Define what data the API expects to receive
class ChatRequest(BaseModel):
    prompt: str

@app.post("/chat")
def chat_endpoint(req: ChatRequest):
    # 1. Search the database
    retrieved_docs = retrieve_context(req.prompt, k=3, persist_directory="data/chroma_db")
    context_text = "\n\n".join([doc.page_content for doc in retrieved_docs])
    
    # 2. Build instructions
    system_instruction = f"""
    You are a helpful assistant answering questions based strictly on the provided document context. 
    DOCUMENT CONTEXT:
    {context_text}
    """
    
    # 3. Call Groq
    response = chat(
    model="mistral",
    messages=[
        {"role": "system", "content": system_instruction},
        {"role": "user", "content": req.prompt}
    ]
    )

    return {"reply": response["message"]["content"]}

# Run this via terminal: uvicorn api:app --reload