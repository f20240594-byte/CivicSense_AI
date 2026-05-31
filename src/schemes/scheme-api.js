function fetchSchemesMock() {
  return Array.from(document.querySelectorAll('#scheme-results-list .scheme-card')).map(card => ({
    category: card.getAttribute('data-category'),
    level: card.getAttribute('data-level'),
    text: card.textContent.trim()
  }));
}
