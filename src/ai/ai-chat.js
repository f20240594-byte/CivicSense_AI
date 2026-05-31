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

function simulateAIReply(msg) {
  const name = currentUser ? currentUser.name.split(' ')[0] : 'there';
  const ward = currentUser ? currentUser.ward : 42;
  const responses = {
    'default': `I can help with that, ${name}! For detailed info, contact the Ward ${ward} office or call the GHMC helpline at 1800-120-4455.`,
    'document': 'For Rythu Bharosa, you need: ✅ Aadhaar card ✅ Pattadar Dharani passbook ✅ Bank account details ✅ Mobile number. If SC/ST/OBC, also bring your caste certificate. Visit your MRO with these.',
    'eligib': `Based on your profile, you may be eligible for Aarogyasri if you have a BPL card. Verify at the nearest Mee Seva centre with your Aadhaar and income certificate.`,
    'status': 'Check PM-KISAN status: visit pmkisan.gov.in → Beneficiary Status → enter Aadhaar. Next installment: Dec 2024 (₹2,000).',
    'kcc': 'Kisan Credit Card: apply at any cooperative or nationalised bank. Bring Aadhaar, Pattadar passbook, and 2 passport photos. Interest: 4%.',
    'ward': `Your ward is Ward ${ward}. Councillor: ${currentUser ? currentUser.councillor : 'Mohd. Rashid Khan'}. Office: Mon–Fri 10am–5pm. Call: 040-2345-6789.`,
    'complaint': `To file a complaint in Ward ${ward}, go to the "File Complaint" tab. For emergencies, mark it as 🚨 Emergency and your case will be escalated to the ward supervisor immediately.`,
  };
  const lower = msg.toLowerCase();
  let reply = responses['default'];
  if (lower.includes('document') || lower.includes('rythu')) reply = responses['document'];
  else if (lower.includes('eligib') || lower.includes('aarogyasri')) reply = responses['eligib'];
  else if (lower.includes('status') || lower.includes('pm-kisan') || lower.includes('pm kisan')) reply = responses['status'];
  else if (lower.includes('kisan credit') || lower.includes('kcc')) reply = responses['kcc'];
  else if (lower.includes('ward') || lower.includes('councillor') || lower.includes('office')) reply = responses['ward'];
  else if (lower.includes('complaint') || lower.includes('report') || lower.includes('pothole') || lower.includes('drain')) reply = responses['complaint'];
  addAIMsg('bot', reply);
}

function handleSearch(e) {
  if (e.key === 'Enter') {
    const val = document.getElementById('hero-search').value.trim();
    if (val) openAI(val);
  }
}
