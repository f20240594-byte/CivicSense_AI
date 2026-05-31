function toggleAI() {
  const w = document.getElementById('ai-window');
  w.classList.toggle('open');
  if (w.classList.contains('open')) {
    const notif = document.querySelector('#ai-fab-btn .notif');
    if (notif) notif.style.display = 'none';
    document.getElementById('ai-input-field').focus();
  }
}

function openAI(msg) {
  const w = document.getElementById('ai-window');
  w.classList.add('open');
  const notif = document.querySelector('#ai-fab-btn .notif');
  if (notif) notif.style.display = 'none';

  if (!msg) {
    const heroInput = document.getElementById('hero-search');
    if (heroInput) {
      msg = heroInput.value.trim();
    }
  }

  if (msg) {
    setTimeout(() => addAIMsg('user', msg), 100);
    setTimeout(() => {
      const loadingBubble = addAIMsg('bot', '⏳ Thinking...');
      sendMessageToAPI(
        msg,
        (reply) => {
          loadingBubble.textContent = reply;
        },
        (error) => {
          loadingBubble.textContent = `❌ Error: ${error}`;
        }
      );
    }, 900);
  }
}

function addAIMsg(type, text) {
  const msgs = document.getElementById('ai-messages');
  const div = document.createElement('div');
  div.className = 'ai-msg ' + type;
  const bubble = document.createElement('div');
  bubble.className = 'ai-bubble';
  bubble.textContent = text;
  div.appendChild(bubble);
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
  return bubble; // Return bubble element so we can update it later
}
