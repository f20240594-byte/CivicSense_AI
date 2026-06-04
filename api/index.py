import os
import tomllib
from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from groq import Groq
from pydantic import BaseModel

from utils.retriever import retrieve_context

GROQ_MODEL = "llama-3.3-70b-versatile"
CHROMA_DB_PATH = Path(__file__).resolve().parents[1] / "data" / "chroma_db"
SYSTEM_INSTRUCTION = """
You are CivicSense AI, a concise civic assistant for Hyderabad and Telangana.
Help users understand government schemes, required documents, complaint routing,
and nearby civic offices. If you are unsure, say so and suggest checking with the
nearest Mee Seva centre or MRO office.
"""

app = FastAPI()

# Allow your HTML frontend to talk to this API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


def get_groq_api_key():
    """Load Groq key from env first, then Streamlit secrets."""
    api_key = os.environ.get("GROQ_API_KEY")
    if api_key:
        return api_key

    secrets_path = Path(__file__).resolve().parents[1] / ".streamlit" / "secrets.toml"
    if secrets_path.exists():
        with secrets_path.open("rb") as secrets_file:
            secrets = tomllib.load(secrets_file)
        return secrets.get("GROQ_API_KEY")

    return None


def get_groq_client():
    api_key = get_groq_api_key()
    if not api_key:
        raise HTTPException(
            status_code=500,
            detail="GROQ_API_KEY is missing. Add it to the environment or .streamlit/secrets.toml.",
        )

    return Groq(api_key=api_key)


# Define what data the API expects to receive
class ChatRequest(BaseModel):
    prompt: str


@app.post("/chat")
def chat_endpoint(req: ChatRequest):
    # 1. Search the database
    retrieved_docs = retrieve_context(req.prompt, k=3, persist_directory=CHROMA_DB_PATH)
    context_text = "\n\n".join([doc.page_content for doc in retrieved_docs])

    # 2. Build instructions
    system_instruction = f"""
    You are a helpful assistant answering questions based strictly on the provided document context.
    DOCUMENT CONTEXT:
    {context_text}
    """

    # 3. Call Groq
    response = get_groq_client().chat.completions.create(
        model=GROQ_MODEL,
        messages=[
            {"role": "system", "content": system_instruction},
            {"role": "user", "content": req.prompt},
        ],
        stream=False,
    )

    # 4. Return the answer
    return {"reply": response.choices[0].message.content}


# Run this via terminal: uvicorn api.index:app --reload
