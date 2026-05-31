function upvote(btn, count) {
  if (btn.classList.contains('voted')) return;
  btn.classList.add('voted');
  btn.innerHTML = '<i class="fas fa-arrow-up"></i> ' + (count + 1);
  showToast('✓ Upvoted — this issue is now more visible to ward officials');
}

function updateProgress(issueCard) {
  if (!issueCard) return;

  const upvoteBtn = issueCard.querySelector('.upvote-btn');
  const progressLabel = issueCard.querySelector('span[style*="upvotes to auto-escalate"]');
  const progressBar = issueCard.querySelector('div[style*="transition:width"]');
  const count = Number((upvoteBtn ? upvoteBtn.textContent : '').match(/\d+/)?.[0] || 0);
  const threshold = 50;

  if (progressLabel) {
    progressLabel.textContent = count + ' / ' + threshold + ' upvotes to auto-escalate';
  }

  if (progressBar) {
    progressBar.style.width = Math.min(100, Math.round((count / threshold) * 100)) + '%';
  }
}
