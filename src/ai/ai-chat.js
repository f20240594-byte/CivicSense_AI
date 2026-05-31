function sendAIMsg(e) { if (e.key === 'Enter') sendAIMsgBtn(); }

function sendAIMsgBtn() {
  const input = document.getElementById('ai-input-field');
  const val = input.value.trim();
  if (!val) return;
  addAIMsg('user', val);
  input.value = '';
  
  // Show loading indicator
  const loadingMsg = addAIMsg('bot', '⏳ Thinking...');
  
  // Call the API
  sendMessageToAPI(
    val,
    (reply) => {
      // Success: replace loading message with actual reply
      if (loadingMsg) {
        loadingMsg.textContent = reply;
      } else {
        addAIMsg('bot', reply);
      }
    },
    (error) => {
      // Error: show error message
      if (loadingMsg) {
        loadingMsg.textContent = `❌ Error: ${error}`;
      } else {
        addAIMsg('bot', `❌ Error: ${error}`);
      }
    }
  );
}

function handleSearch(e) {
  if (e.key === 'Enter') {
    const val = document.getElementById('hero-search').value.trim();
    if (val) openAI(val);
  }
}
