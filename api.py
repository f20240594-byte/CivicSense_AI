from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from groq import Groq
import os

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

# Initialize Groq (Make sure GROQ_API_KEY is in your environment variables)
client = Groq(api_key=os.environ.get("GROQ_API_KEY"))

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
    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {"role": "system", "content": system_instruction},
            {"role": "user", "content": req.prompt}
        ],
        stream=False
    )
    
    # 4. Return the answer
    return {"reply": response.choices[0].message.content}

# Run this via terminal: uvicorn api:app --reload