/* ═══════════════════════════════════════════════════════════
   ui-helpers.js — Small reusable UI interactions
   ═══════════════════════════════════════════════════════════ */

// ── Pill selectors ────────────────────────────────────────
// Deselects siblings and selects the clicked pill.
function selPill(el) {
  el.closest('.pill-group').querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
  el.classList.add('active');
}

// ── Sidebar filter options ────────────────────────────────
function selFilter(el) {
  el.closest('.filter-section').querySelectorAll('.filter-option').forEach(o => o.classList.remove('active'));
  el.classList.add('active');
}

// ── Issue filter tabs (All / Urgent / Resolved) ───────────
function selFTab(el) {
  el.closest('.filter-tabs').querySelectorAll('.f-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
}

// ── Upvote button ─────────────────────────────────────────
function upvote(btn, count) {
  if (btn.classList.contains('voted')) return;
  btn.classList.add('voted');
  btn.innerHTML = '<i class="fas fa-arrow-up"></i> ' + (count + 1);
  showToast('✓ Upvoted — this issue is now more visible to ward officials');
}

// ── Language switcher ─────────────────────────────────────
function setLang(lang, btn) {
  btn.closest('.lang-toggle').querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  appState.lang = lang;
  showToast('Language set to ' + lang.toUpperCase());
}

// ── Toast notification ────────────────────────────────────
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.style.transform = 'translateX(-50%) translateY(0)';
  setTimeout(() => { t.style.transform = 'translateX(-50%) translateY(80px)'; }, 3000);
}
