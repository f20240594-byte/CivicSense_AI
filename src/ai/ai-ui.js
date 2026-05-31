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
  if (msg) {
    setTimeout(() => addAIMsg('user', msg), 100);
    setTimeout(() => simulateAIReply(msg), 900);
  }
}

function addAIMsg(type, text) {
  const msgs = document.getElementById('ai-messages');
  const div = document.createElement('div');
  div.className = 'ai-msg ' + type;
  div.innerHTML = '<div class="ai-bubble">' + text + '</div>';
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}
