/* ═══════════════════════════════════════════════════════════
   navigation.js — Screen switching and tab highlighting
   ═══════════════════════════════════════════════════════════ */

// ── Switch the visible screen ─────────────────────────────
function showScreen(id) {
  // Guard: protected screens require login
  if (!currentUser && id !== 'home') {
    showAuthModal('login');
    showToast('Please log in to access ' + id);
    return;
  }

  // Deactivate all screens and tabs
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));

  // Activate the requested screen and its tab
  const screen = document.getElementById('screen-' + id);
  const tab    = document.getElementById('tab-' + id);
  if (screen) screen.classList.add('active');
  if (tab)    tab.classList.add('active');

  appState.screen = id;
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Update the browser tab title
  const titles = {
    home:      'CivicSense AI — Hyderabad',
    complaint: 'File Complaint — CivicSense AI',
    scheme:    'Government Schemes — CivicSense AI',
    local:     'Local Issues — CivicSense AI',
    ward:      'Ward Information — CivicSense AI',
  };
  document.title = titles[id] || 'CivicSense AI';
}
