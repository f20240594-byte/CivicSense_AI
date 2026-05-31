const schemeFilterState = { cat: 'all', level: 'all' };

function filterSchemes(el, type) {
  // Update active state within section
  el.closest('.filter-section').querySelectorAll('.filter-option').forEach(o => o.classList.remove('active'));
  el.classList.add('active');
  // Update state
  const val = el.getAttribute('data-filter-cat') || el.getAttribute('data-filter-level') || 'all';
  schemeFilterState[type] = val;
  applySchemeFilters();
}

function applySchemeFilters() {
  const cards = document.querySelectorAll('#scheme-results-list .scheme-card');
  const searchVal = (document.getElementById('scheme-search-input')?.value || '').toLowerCase().trim();
  const clearBtn = document.getElementById('scheme-clear-btn');
  if (clearBtn) clearBtn.style.display = searchVal ? 'block' : 'none';

  let visibleCount = 0;
  cards.forEach(card => {
    const cat = card.getAttribute('data-category') || '';
    const level = card.getAttribute('data-level') || '';
    const text = card.textContent.toLowerCase();

    const catMatch = schemeFilterState.cat === 'all' || cat === schemeFilterState.cat;
    const levelMatch = schemeFilterState.level === 'all' || level === schemeFilterState.level;
    const searchMatch = !searchVal || text.includes(searchVal);

    if (catMatch && levelMatch && searchMatch) {
      card.style.display = '';
      visibleCount++;
    } else {
      card.style.display = 'none';
    }
  });

  const empty = document.getElementById('scheme-empty');
  const countEl = document.getElementById('scheme-result-count');
  if (empty) empty.style.display = visibleCount === 0 ? 'block' : 'none';
  if (countEl) {
    const isFiltered = schemeFilterState.cat !== 'all' || schemeFilterState.level !== 'all' || searchVal;
    countEl.textContent = isFiltered ? `Showing ${visibleCount} of ${cards.length} schemes` : '';
  }
  // Show toast with count when filter changes
  if (schemeFilterState.cat !== 'all' || schemeFilterState.level !== 'all') {
    showToast(`🔍 ${visibleCount} scheme${visibleCount !== 1 ? 's' : ''} match your filter`);
  }
}

function resetSchemeFilters() {
  schemeFilterState.cat = 'all';
  schemeFilterState.level = 'all';
  const searchInput = document.getElementById('scheme-search-input');
  if (searchInput) searchInput.value = '';
  // Reset all filter option active states
  document.querySelectorAll('[data-filter-cat]').forEach(el => {
    el.classList.toggle('active', el.getAttribute('data-filter-cat') === 'all');
  });
  document.querySelectorAll('[data-filter-level]').forEach(el => {
    el.classList.toggle('active', el.getAttribute('data-filter-level') === 'all');
  });
  applySchemeFilters();
}
