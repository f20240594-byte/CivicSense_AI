import streamlit as st
from groq import Groq

# Import your custom search engine!
from utils.retriever import retrieve_context

# 1. Setup the Page and Client
st.set_page_config(page_title="My RAG Chatbot", page_icon="📚")
st.title("Document RAG Chatbot 📚")

# --- API KEY SAFETY CHECK ---
if "GROQ_API_KEY" not in st.secrets:
    st.error("🚨 API Key missing! Please add it to your secrets.")
    st.stop() # This stops the app from running further and crashing
else:
    # Optional: A temporary success message you can delete later
    st.success("✅ API Key loaded successfully!")
# ----------------------------

# Use Streamlit Secrets for security (Requirement #4)
client = Groq(api_key=st.secrets["GROQ_API_KEY"])

# 2. Sidebar with Reset Button (Requirement #3)
with st.sidebar:
    st.header("Controls")
    if st.button("Clear Conversation"):
        st.session_state.messages = []
        st.rerun()

# 3. Initialize chat history
if "messages" not in st.session_state:
    st.session_state.messages = []

# 4. Display past chat messages
for message in st.session_state.messages:
    if message["role"] != "system": # We hide the system prompts from the UI
        with st.chat_message(message["role"]):
            st.markdown(message["content"])

# 5. React to user input
if prompt := st.chat_input("Ask a question about the document..."):
    
    # Show user message in UI and save to history
    with st.chat_message("user"):
        st.markdown(prompt)
    st.session_state.messages.append({"role": "user", "content": prompt})

    # --- THE RAG MAGIC HAPPENS HERE ---
    
    # A. Search the database for relevant chunks
    with st.spinner("Searching document..."):
        # Explicitly set the path from the root folder!
        retrieved_docs = retrieve_context(prompt, k=3, persist_directory="data/chroma_db")
        
        # Combine the chunks into a single text block
        context_text = "\n\n".join([doc.page_content for doc in retrieved_docs])
    
    # B. Build the secret System Prompt
    system_instruction = f"""
    You are a helpful assistant answering questions based strictly on the provided document context. 
    If the answer is not contained in the context, politely say that you cannot find the answer in the document.
    
    DOCUMENT CONTEXT:
    {context_text}
    """
    
    # C. Prepare the message list for Groq (System Instructions + Chat History)
    api_messages = [{"role": "system", "content": system_instruction}]
    for m in st.session_state.messages:
        api_messages.append({"role": m["role"], "content": m["content"]})

    # 6. Generate and display the bot's response
    with st.chat_message("assistant"):
        
        # Show which chunks were used (Requirement #3)
        with st.expander("🔍 View Retrieved Context"):
            for i, doc in enumerate(retrieved_docs, 1):
                st.markdown(f"**Chunk {i}:**\n {doc.page_content}")
                st.divider()

        # Stream the response from Groq
        stream = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=api_messages,
            stream=True,
        )
        
        # Safely extract the stream chunks
        placeholder = st.empty()
        full_response = ""
        
        for chunk in stream:
            if chunk.choices and chunk.choices[0].delta.content is not None:
                full_response += chunk.choices[0].delta.content
                placeholder.markdown(full_response + "▌")
        
        placeholder.markdown(full_response)
    
    # Save the assistant's response to history
    st.session_state.messages.append({"role": "assistant", "content": full_response})