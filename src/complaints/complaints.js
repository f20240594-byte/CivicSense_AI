function initComplaints() {
  loadComplaintsUI();
  updateComplaintBadge();
}

function loadComplaintsUI() {
  const recentComplaints = getRecentComplaints();
  const container = document.querySelector('.recent-complaints');
  if (!container) return;

  if (recentComplaints.length === 0) {
    container.innerHTML = `
      <div class="aside-title" style="font-size:16px;margin-bottom:12px">Your complaints</div>
      <div style="padding:16px;background:#f5f5f5;border-radius:8px;text-align:center;color:#999;font-size:12px">
        No complaints yet. File one to get started!
      </div>
    `;
    return;
  }

  let html = `<div class="aside-title" style="font-size:16px;margin-bottom:12px">Your complaints (${recentComplaints.length})</div>`;
  recentComplaints.slice(0, 3).forEach(c => {
    html += `
      <div class="complaint-item" style="padding:12px;background:#f9f9f9;border-left:3px solid ${c.priority === 'urgent' ? '#E63946' : c.priority === 'high' ? '#E07B39' : '#2E7D55'};border-radius:6px;margin-bottom:10px;cursor:pointer" onclick="showComplaintDetail(${c.id})">
        <div style="display:flex;justify-content:space-between;align-items:start">
          <div>
            <div style="font-size:13px;font-weight:600;color:#1a1a1a">#${c.id}</div>
            <div style="font-size:12px;color:#666;margin-top:2px">${c.category}</div>
            <div style="font-size:11px;color:#999;margin-top:4px">${c.description.substring(0, 50)}...</div>
          </div>
          <div style="font-size:10px;padding:4px 8px;background:${c.priority === 'urgent' ? '#ffe0e0' : c.priority === 'high' ? '#fff3e0' : '#e0f5e9'};color:${c.priority === 'urgent' ? '#E63946' : c.priority === 'high' ? '#E07B39' : '#2E7D55'};border-radius:4px;font-weight:600">${c.priority}</div>
        </div>
      </div>
    `;
  });
  container.innerHTML = html;
}

function getRecentComplaints() {
  const saved = localStorage.getItem('civicsense_complaints');
  return saved ? JSON.parse(saved) : [];
}

function saveComplaint(complaintData) {
  const complaints = getRecentComplaints();
  const newComplaint = {
    id: 4000 + complaints.length + 1,
    timestamp: new Date().toISOString(),
    ...complaintData
  };
  complaints.push(newComplaint);
  localStorage.setItem('civicsense_complaints', JSON.stringify(complaints));
  return newComplaint;
}

function updateComplaintBadge() {
  const count = getRecentComplaints().length;
  const badge = document.querySelector('.action-card.complaint .card-count');
  if (badge) badge.textContent = count + ' filed';
}

function showComplaintDetail(id) {
  const complaints = getRecentComplaints();
  const c = complaints.find(x => x.id === id);
  if (!c) return;

  const modal = document.createElement('div');
  modal.style.cssText = `
    position:fixed;inset:0;z-index:999;background:rgba(0,0,0,0.55);
    display:flex;align-items:center;justify-content:center;padding:20px;
  `;
  modal.innerHTML = `
    <div style="background:#fff;border-radius:16px;max-width:500px;width:100%;padding:24px;max-height:80vh;overflow-y:auto">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
        <h3 style="margin:0;font-size:18px;font-weight:600">Complaint #${c.id}</h3>
        <button onclick="this.closest('[role=dialog]')?.remove()" style="background:none;border:none;font-size:20px;cursor:pointer">×</button>
      </div>
      <div style="margin-bottom:16px">
        <div style="font-size:12px;color:#999;margin-bottom:8px">Category</div>
        <div style="padding:8px 12px;background:#f5f5f5;border-radius:6px;font-size:13px;font-weight:500">${c.category}</div>
      </div>
      <div style="margin-bottom:16px">
        <div style="font-size:12px;color:#999;margin-bottom:8px">Description</div>
        <div style="padding:12px;background:#f5f5f5;border-radius:6px;font-size:13px;line-height:1.6">${c.description}</div>
      </div>
      <div style="margin-bottom:16px">
        <div style="font-size:12px;color:#999;margin-bottom:8px">Priority</div>
        <div style="padding:6px 12px;background:${c.priority === 'urgent' ? '#ffe0e0' : c.priority === 'high' ? '#fff3e0' : '#e0f5e9'};color:${c.priority === 'urgent' ? '#E63946' : c.priority === 'high' ? '#E07B39' : '#2E7D55'};border-radius:6px;font-weight:600;display:inline-block">${c.priority}</div>
      </div>
      <div style="margin-bottom:16px">
        <div style="font-size:12px;color:#999;margin-bottom:8px">Filed on</div>
        <div style="font-size:13px">${new Date(c.timestamp).toLocaleString()}</div>
      </div>
      <button onclick="this.closest('[role=dialog]')?.remove()" style="width:100%;padding:12px;background:#1B5E3B;color:#fff;border:none;border-radius:8px;font-weight:600;cursor:pointer">Close</button>
    </div>
  `;
  modal.setAttribute('role', 'dialog');
  document.body.appendChild(modal);
}
