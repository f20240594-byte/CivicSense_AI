/* ═══════════════════════════════════════════════════════════
   location.js — GPS-based ward detection and UI banners
   ═══════════════════════════════════════════════════════════ */

// ── Detect user location via GPS ──────────────────────────
function detectLocation() {
  if (!navigator.geolocation) {
    showToast('📍 Geolocation not supported — using profile ward');
    return;
  }

  showLocationBanner('detecting');

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const { latitude: lat, longitude: lng } = pos.coords;
      const matched = WARD_GEO.find(w =>
        lat >= w.latMin && lat <= w.latMax &&
        lng >= w.lngMin && lng <= w.lngMax
      );

      if (matched) {
        applyWardInfo(matched);
        showLocationBanner('success', matched.area, matched.ward);
      } else {
        // GPS found but outside known ward boundaries — fall back to profile ward
        const fallback = getProfileWard();
        applyWardInfo(fallback);
        showLocationBanner('fallback', fallback.area, fallback.ward);
      }
    },
    (_err) => {
      // User denied or GPS timed out
      const fallback = getProfileWard();
      applyWardInfo(fallback);
      showLocationBanner('denied', fallback.area, fallback.ward);
    },
    { timeout: 8000, maximumAge: 300000 }
  );
}

// ── Apply ward info to all dynamic UI elements ────────────
function applyWardInfo(ward) {
  if (currentUser) {
    currentUser.ward        = ward.ward;
    currentUser.area        = ward.area;
    currentUser.zone        = ward.zone;
    currentUser.councillor  = ward.councillor;
    sessionStorage.setItem('civicsense_user', JSON.stringify(currentUser));
  }

  document.querySelector('.brand-text span').textContent = 'HYDERABAD · WARD ' + ward.ward;

  const wardPills = document.querySelectorAll('.ward-pill');
  if (wardPills[0]) wardPills[0].innerHTML = '<i class="fas fa-map-pin"></i> Ward ' + ward.ward + ' · GHMC ' + ward.zone;
  if (wardPills[1]) wardPills[1].innerHTML = '<i class="fas fa-user"></i> Cllr: ' + ward.councillor;

  updateWardInfo(ward);
}

// ── Update ward-specific text inside screens ──────────────
function updateWardInfo(ward) {
  ward = ward || getProfileWard();

  const wardTitle = document.querySelector('#screen-ward .screen-title');
  if (wardTitle) wardTitle.textContent = 'Ward ' + ward.ward + ' · ' + ward.area;

  const rcfName = document.querySelector('.rcf-name');
  if (rcfName) rcfName.textContent = ward.councillor;

  const sidebarWard = document.querySelector('.sidebar-card-header h4');
  if (sidebarWard) sidebarWard.textContent = 'Ward ' + ward.ward + ' · ' + ward.area;

  const issuesTitle = document.querySelector('.issues-header h3');
  if (issuesTitle) issuesTitle.textContent = 'Ward ' + ward.ward + ' issues';
}

// ── Show a sliding status banner below the topbar ─────────
function showLocationBanner(status, area, ward) {
  const existing = document.getElementById('loc-banner');
  if (existing) existing.remove();

  const configs = {
    detecting: { bg: '#1B4F8A', icon: 'fas fa-circle-notch fa-spin', msg: 'Detecting your location…' },
    success:   { bg: '#1B5E3B', icon: 'fas fa-check-circle',         msg: `📍 Location detected — Ward ${ward}, ${area}` },
    fallback:  { bg: '#C8941A', icon: 'fas fa-info-circle',          msg: `📍 Using profile ward — Ward ${ward}, ${area}` },
    denied:    { bg: '#C8941A', icon: 'fas fa-exclamation-circle',   msg: `📍 Location blocked — showing Ward ${ward}, ${area}` },
  };
  const cfg = configs[status];

  const banner = document.createElement('div');
  banner.id = 'loc-banner';
  banner.style.cssText = `
    position:fixed; top:60px; left:0; right:0; z-index:90;
    background:${cfg.bg}; color:#fff;
    padding:8px 20px; font-size:12px; font-weight:500;
    display:flex; align-items:center; gap:8px;
    transform:translateY(-40px); transition:transform 0.3s ease;
  `;
  banner.innerHTML = `
    <i class="${cfg.icon}"></i> ${cfg.msg}
    <button onclick="document.getElementById('loc-banner').remove()"
      style="margin-left:auto;background:none;border:none;color:rgba(255,255,255,0.7);cursor:pointer;font-size:14px">
      <i class="fas fa-times"></i>
    </button>
  `;
  document.body.appendChild(banner);

  // Animate in
  setTimeout(() => banner.style.transform = 'translateY(0)', 50);

  // Auto-dismiss after 4s (but not the "detecting" spinner)
  if (status !== 'detecting') {
    setTimeout(() => {
      if (banner.parentNode) {
        banner.style.transform = 'translateY(-40px)';
        setTimeout(() => { if (banner.parentNode) banner.remove(); }, 300);
      }
    }, 4000);
  }
}

// ── Helper: get the ward matching the user's profile ward ─
function getProfileWard() {
  return WARD_GEO.find(w => w.ward === (currentUser ? currentUser.ward : 42)) || WARD_GEO[0];
}
