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

let savedIssues = JSON.parse(localStorage.getItem('civicsense_local_issues') || '[]');

function showLocalIssueModal() {
  const modal = document.createElement('div');
  modal.id = 'local-issue-modal';
  modal.style.cssText = `
    position:fixed;inset:0;z-index:999;background:rgba(0,0,0,0.55);
    display:flex;align-items:center;justify-content:center;padding:20px;
  `;
  modal.innerHTML = `
    <div style="background:#fff;border-radius:16px;max-width:500px;width:100%;overflow:hidden">
      <div style="background:#1B5E3B;color:#fff;padding:20px;font-size:18px;font-weight:600">
        <i class="fas fa-map-marker-alt"></i> Report a Local Issue
      </div>
      <div style="padding:24px">
        <div style="margin-bottom:16px">
          <label style="font-size:12px;font-weight:600;color:#333;text-transform:uppercase;display:block;margin-bottom:6px">Category</label>
          <select id="issue-category" style="width:100%;padding:10px;border:1px solid #ddd;border-radius:8px;font-size:13px;font-family:'DM Sans',sans-serif">
            <option>Drainage overflow</option>
            <option>Pothole/Road damage</option>
            <option>Streetlight not working</option>
            <option>Garbage accumulation</option>
            <option>Open manhole</option>
            <option>Water supply issue</option>
            <option>Other</option>
          </select>
        </div>
        <div style="margin-bottom:16px">
          <label style="font-size:12px;font-weight:600;color:#333;text-transform:uppercase;display:block;margin-bottom:6px">Description</label>
          <textarea id="issue-description" placeholder="Describe the issue in detail..." style="width:100%;padding:10px;border:1px solid #ddd;border-radius:8px;font-size:13px;font-family:'DM Sans',sans-serif;min-height:100px;box-sizing:border-box"></textarea>
        </div>
        <div style="margin-bottom:16px">
          <label style="font-size:12px;font-weight:600;color:#333;text-transform:uppercase;display:block;margin-bottom:6px">Priority Level</label>
          <div style="display:flex;gap:10px">
            <label style="flex:1;cursor:pointer">
              <input type="radio" name="issue-priority" value="low" checked style="margin-right:6px"> Low
            </label>
            <label style="flex:1;cursor:pointer">
              <input type="radio" name="issue-priority" value="high" style="margin-right:6px"> High
            </label>
            <label style="flex:1;cursor:pointer">
              <input type="radio" name="issue-priority" value="urgent" style="margin-right:6px"> Urgent
            </label>
          </div>
        </div>
        <div style="display:flex;gap:10px">
          <button onclick="submitLocalIssue()" style="flex:1;padding:12px;background:#1B5E3B;color:#fff;border:none;border-radius:8px;font-weight:600;cursor:pointer">
            <i class="fas fa-check"></i> Submit
          </button>
          <button onclick="document.getElementById('local-issue-modal')?.remove()" style="flex:1;padding:12px;background:#f5f5f5;color:#333;border:none;border-radius:8px;font-weight:600;cursor:pointer">
            Cancel
          </button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
}

function submitLocalIssue() {
  const category = document.getElementById('issue-category')?.value;
  const description = document.getElementById('issue-description')?.value;
  const priority = document.querySelector('input[name="issue-priority"]:checked')?.value || 'high';
  
  if (!description || description.length < 10) {
    showToast('⚠️ Please provide a detailed description');
    return;
  }
  
  const newIssue = {
    id: 'ISSUE-' + Date.now(),
    category,
    description,
    priority,
    timestamp: new Date().toISOString(),
    upvotes: 1,
    status: 'active'
  };
  
  savedIssues.push(newIssue);
  localStorage.setItem('civicsense_local_issues', JSON.stringify(savedIssues));
  
  document.getElementById('local-issue-modal')?.remove();
  showToast('✓ Issue reported! Help others by upvoting similar issues.');
}
