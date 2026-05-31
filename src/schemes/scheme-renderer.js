function getVisibleSchemeCards() {
  return Array.from(document.querySelectorAll('#scheme-results-list .scheme-card')).filter(card => card.style.display !== 'none');
}
