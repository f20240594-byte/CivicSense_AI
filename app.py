from typing import Any, cast

import streamlit as st
from groq import Groq

# Import your custom search engine!
from utils.retriever import retrieve_context

# ==========================================
# 1. EASY CUSTOMIZATION CONFIGURATION
# Edit these values to completely change the app's look and behavior
# ==========================================
APP_CONFIG: dict[str, Any] = {
    "page_title": "My RAG Chatbot",
    "page_icon": "📚",
    "main_title": "Document Intelligence 📚",
    "welcome_message": "Hello! I'm ready to answer questions based on your documents. What would you like to know?",
    "bot_avatar": "🤖",
    "user_avatar": "👤",
    "available_models": ["llama-3.3-70b-versatile", "mixtral-8x7b-32768", "gemma2-9b-it"],
    "chroma_dir": "data/chroma_db",
    "default_chunks": 3
}

# ==========================================
# 2. SETUP & INITIALIZATION
# ==========================================
st.set_page_config(
    page_title=cast(str, APP_CONFIG["page_title"]),
    page_icon=cast(str, APP_CONFIG["page_icon"]),
    layout="centered"
)
st.title(cast(str, APP_CONFIG["main_title"]))

# API Key Safety Check (Removed the persistent success message for a cleaner UI)
if "GROQ_API_KEY" not in st.secrets:
    st.error("🚨 API Key missing! Please add it to your `.streamlit/secrets.toml` file.")
    st.stop()

client = Groq(api_key=st.secrets["GROQ_API_KEY"])

# Initialize chat history with a default welcome message
if "messages" not in st.session_state:
    st.session_state.messages = [{"role": "assistant", "content": APP_CONFIG["welcome_message"]}]

# ==========================================
# 3. ENHANCED SIDEBAR (Settings & Controls)
# ==========================================
with st.sidebar:
    st.header("⚙️ Settings")
    
    # Let the user choose the model dynamically
    selected_model = st.selectbox(
        "Choose AI Model",
        cast(list[str], APP_CONFIG["available_models"]),
    )
    
    # Let the user control how much context is retrieved
    num_chunks = st.slider(
        "Context Chunks to Retrieve", 
        min_value=1, 
        max_value=10, 
        value=cast(int, APP_CONFIG["default_chunks"]),
        help="Higher values give the AI more context but might dilute the answer."
    )
    
    st.divider()
    
    st.header("🛠️ Controls")
    # Using `use_container_width` makes the button look much better in the sidebar
    if st.button("🗑️ Clear Conversation", use_container_width=True):
        st.session_state.messages = [{"role": "assistant", "content": APP_CONFIG["welcome_message"]}]
        st.rerun()

# ==========================================
# 4. MAIN CHAT UI
# ==========================================
# Display past chat messages with custom avatars
for message in st.session_state.messages:
    if message["role"] != "system":
        avatar = (
            cast(str, APP_CONFIG["user_avatar"])
            if message["role"] == "user"
            else cast(str, APP_CONFIG["bot_avatar"])
        )
        with st.chat_message(message["role"], avatar=avatar):
            st.markdown(message["content"])

# ==========================================
# 5. CHAT INPUT & RAG PROCESSING
# ==========================================
if prompt := st.chat_input("Ask a question about the document..."):
    
    # Show user message in UI and save to history
    with st.chat_message("user", avatar=cast(str, APP_CONFIG["user_avatar"])):
        st.markdown(prompt)
    st.session_state.messages.append({"role": "user", "content": prompt})

    # A. Search the database for relevant chunks
    with st.spinner("🔍 Searching document base..."):
        retrieved_docs = retrieve_context(
            prompt,
            k=num_chunks,
            persist_directory=cast(str, APP_CONFIG["chroma_dir"]),
        )
        context_text = "\n\n".join([doc.page_content for doc in retrieved_docs])
    
    # B. Build the secret System Prompt
    system_instruction = f"""
    You are a helpful assistant answering questions based strictly on the provided document context. 
    If the answer is not contained in the context, politely say that you cannot find the answer in the document.
    
    DOCUMENT CONTEXT:
    {context_text}
    """
    
    # C. Prepare the message list for Groq
    api_messages: list[dict[str, str]] = [{"role": "system", "content": system_instruction}]
    for m in st.session_state.messages:
        # We skip system messages to avoid feeding the model instructions twice
        if m["role"] != "system":
            api_messages.append({"role": m["role"], "content": m["content"]})

    # 6. Generate and display the bot's response
    with st.chat_message("assistant", avatar=cast(str, APP_CONFIG["bot_avatar"])):
        
        # Show which chunks were used (conditionally, so it doesn't error if empty)
        if retrieved_docs:
            with st.expander("📑 View Retrieved Context"):
                for i, doc in enumerate(retrieved_docs, 1):
                    st.markdown(f"**Chunk {i}:**\n {doc.page_content}")
                    if i < len(retrieved_docs):
                        st.divider()

        # Stream the response from Groq
        try:
            stream = client.chat.completions.create(
                model=selected_model,
                messages=cast(Any, api_messages),
                stream=True,
            )
            
            # Safely extract the stream chunks with a blinking cursor effect
            placeholder = st.empty()
            full_response = ""
            
            for chunk in cast(Any, stream):
                if chunk.choices and chunk.choices[0].delta.content is not None:
                    full_response += chunk.choices[0].delta.content
                    placeholder.markdown(full_response + "▌")
            
            placeholder.markdown(full_response)
            
            # Save the assistant's response to history
            st.session_state.messages.append({"role": "assistant", "content": full_response})
            
        except Exception as e:
            # Catch errors (like rate limits) so the app doesn't crash completely
            st.error(f"An error occurred while generating the response: {e}")
            # hi
            
