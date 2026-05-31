function showScreen(id) {
  if (!currentUser && id !== 'home') { showAuthModal('login'); showToast('Please log in to access ' + id); return; }
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
  const screen = document.getElementById('screen-' + id);
  const tab = document.getElementById('tab-' + id);
  if (screen) screen.classList.add('active');
  if (tab) tab.classList.add('active');
  appState.screen = id;
  window.scrollTo({ top: 0, behavior: 'smooth' });
  // Update page title
  const titles = { home: 'CivicSense AI — Hyderabad', complaint: 'File Complaint — CivicSense AI', scheme: 'Government Schemes — CivicSense AI', local: 'Local Issues — CivicSense AI', ward: 'Ward Information — CivicSense AI' };
  document.title = titles[id] || 'CivicSense AI';
}

function selPill(el) {
  const group = el.closest('.pill-group');
  group.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
  el.classList.add('active');
}

function selFilter(el) {
  el.closest('.filter-section').querySelectorAll('.filter-option').forEach(o => o.classList.remove('active'));
  el.classList.add('active');
}

function selFTab(el) {
  el.closest('.filter-tabs').querySelectorAll('.f-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
}
