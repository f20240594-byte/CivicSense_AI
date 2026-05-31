function filterIssueCards(type) {
  const cards = document.querySelectorAll('#issues-list-container .issue-card');
  cards.forEach(card => {
    const t = card.getAttribute('data-issue-type') || 'active';
    if (type === 'all') { card.style.display = ''; return; }
    if (type === 'urgent') { card.style.display = t === 'urgent' ? '' : 'none'; return; }
    if (type === 'resolved') { card.style.display = t === 'resolved' ? '' : 'none'; return; }
    if (type === 'trending') {
      const hasTrending = card.querySelector('.issue-header')?.textContent.includes('') || card.innerHTML.includes('Trending');
      card.style.display = (t === 'active' || t === 'urgent') ? '' : 'none';
    }
  });
}
