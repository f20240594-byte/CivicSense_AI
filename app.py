import streamlit as st
from groq import Groq

# 1. Initialize the Groq client
client = Groq(api_key=st.secrets["GROQ_API_KEY"])

st.title("My Groq Chatbot ⚡")

# OPTIONAL: Add a reset button in the sidebar to clear stuck sessions manually
if st.sidebar.button("Clear Chat History"):
    st.session_state.messages = []
    st.rerun()

# 2. Initialize chat history safely
if "messages" not in st.session_state:
    st.session_state.messages = []

# 3. Display past chat messages from history on app rerun
for message in st.session_state.messages:
    with st.chat_message(message["role"]):
        st.markdown(message["content"])

# 4. React to user input
if prompt := st.chat_input("What's on your mind?"):
    
    # Display the user's message in the chat container
    with st.chat_message("user"):
        st.markdown(prompt)
    
    # Add the user's message to the chat history
    st.session_state.messages.append({"role": "user", "content": prompt})

    # 5. Generate and display the bot's response
    with st.chat_message("assistant"):
        stream = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {"role": m["role"], "content": str(m["content"])}  # Force cast to string for safety
                for m in st.session_state.messages
            ],
            stream=True,
        )
        
        # Explicitly build the string chunk by chunk into a placeholder
        # This completely avoids any underlying Streamlit compatibility bugs with Groq streams
        placeholder = st.empty()
        full_response = ""
        
        for chunk in stream:
            if chunk.choices and chunk.choices[0].delta.content is not None:
                full_response += chunk.choices[0].delta.content
                placeholder.markdown(full_response + "▌") # Typewriter effect cursor
        
        placeholder.markdown(full_response) # Final static display
    
    # Add the pristine string response to the chat history
    st.session_state.messages.append({"role": "assistant", "content": full_response})