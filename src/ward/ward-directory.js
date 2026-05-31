function renderWardGrid(wards) {
  const grid = document.getElementById('ward-grid');
  if (!grid) return;
  grid.innerHTML = wards.map(w => `
    <div onclick="jumpToWard(${w.ward})" style="background:#fff;border:1px solid var(--border);border-radius:12px;padding:14px 16px;cursor:pointer;transition:all 0.15s;" onmouseover="this.style.borderColor='var(--green-accent)';this.style.transform='translateY(-2px)'" onmouseout="this.style.borderColor='var(--border)';this.style.transform='none'">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px">
        <span style="font-size:11px;font-weight:700;color:var(--green-mid);letter-spacing:0.05em">WARD ${w.ward}</span>
        <span style="font-size:10px;color:var(--ink-muted);background:var(--surface);border-radius:10px;padding:2px 7px">${w.zone.split(' ')[0]+' '+w.zone.split(' ')[1]}</span>
      </div>
      <div style="font-size:13px;font-weight:600;color:var(--ink);margin-bottom:3px">${w.area}</div>
      <div style="font-size:11px;color:var(--ink-soft)"><i class="fas fa-user" style="font-size:9px;margin-right:3px"></i>${w.councillor}</div>
    </div>
  `).join('');
  document.getElementById('ward-count-label').textContent = `Showing ${wards.length} of 300 wards`;
}

function filterWards(query) {
  const zone = document.getElementById('ward-zone-filter').value;
  const q = (query || '').toLowerCase().trim();
  let filtered = WARD_GEO;
  if (zone) filtered = filtered.filter(w => w.zone.includes(zone));
  if (q) filtered = filtered.filter(w => w.area.toLowerCase().includes(q) || String(w.ward).includes(q) || w.councillor.toLowerCase().includes(q));
  renderWardGrid(filtered);
}

function jumpToWard(wardNum) {
  const w = WARD_GEO.find(x => x.ward === wardNum);
  if (w) { applyWardInfo(w); showScreen('ward'); showToast('📍 Switched to Ward ' + wardNum + ' · ' + w.area); }
}

function toggleWardDirectory() {
  const dir = document.getElementById('ward-directory');
  if (!dir) return;
  const isOpen = dir.style.display !== 'none';
  if (isOpen) {
    // Closing: collapse with smooth animation
    dir.style.maxHeight = dir.scrollHeight + 'px';
    dir.style.overflow = 'hidden';
    dir.style.transition = 'max-height 0.4s ease, opacity 0.3s ease';
    dir.style.opacity = '0';
    setTimeout(() => {
      dir.style.maxHeight = '0';
    }, 10);
    setTimeout(() => {
      dir.style.display = 'none';
      dir.style.maxHeight = '';
      dir.style.overflow = '';
      dir.style.opacity = '';
      dir.style.transition = '';
    }, 420);
    // Update button label
    const btn = document.getElementById('ward-dir-btn');
    if (btn) btn.innerHTML = '<i class="fas fa-th-list"></i> Browse all 300 wards';
  } else {
    // Opening: show, render, then scroll smoothly to it
    dir.style.display = 'block';
    dir.style.opacity = '0';
    dir.style.transition = 'opacity 0.35s ease';
    renderWardGrid(WARD_GEO);
    // Slight delay so the DOM paints before scroll
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        dir.style.opacity = '1';
        // Scroll ward-directory into view with a small top offset
        const topOffset = dir.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: topOffset, behavior: 'smooth' });
      });
    });
    // Update button label
    const btn = document.getElementById('ward-dir-btn');
    if (btn) btn.innerHTML = '<i class="fas fa-chevron-up"></i> Collapse ward list';
  }
}
