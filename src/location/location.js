function requestLocationUber() {
  const overlay = document.createElement('div');
  overlay.id = 'loc-overlay';
  overlay.style.cssText = 'position:fixed;inset:0;z-index:500;background:rgba(15,30,20,0.82);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:20px;';
  overlay.innerHTML = `
    <div style="background:#fff;border-radius:24px;width:100%;max-width:360px;overflow:hidden;box-shadow:0 24px 80px rgba(0,0,0,0.35);text-align:center">
      <div style="background:linear-gradient(135deg,#1B5E3B,#2E7D55);padding:36px 28px 28px">
        <div style="width:64px;height:64px;background:rgba(255,255,255,0.15);border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 16px;font-size:28px">📍</div>
        <div style="color:#fff;font-family:'DM Serif Display',serif;font-size:22px;line-height:1.2;margin-bottom:8px">Know your ward,<br>own your city</div>
        <div style="color:rgba(255,255,255,0.7);font-size:13px;line-height:1.5">CivicSense needs your location to show your ward councillor, nearby issues, and schemes you qualify for.</div>
      </div>
      <div style="padding:24px 24px 28px">
        <button onclick="grantLocation()" style="width:100%;padding:14px;background:#1B5E3B;color:#fff;border:none;border-radius:12px;font-family:'DM Sans',sans-serif;font-size:15px;font-weight:600;cursor:pointer;margin-bottom:10px;display:flex;align-items:center;justify-content:center;gap:8px">
          <i class="fas fa-crosshairs"></i> Use my location
        </button>
        <button onclick="skipLocation()" style="width:100%;padding:12px;background:none;color:#6B6B6B;border:1px solid #e0e0e0;border-radius:12px;font-family:'DM Sans',sans-serif;font-size:14px;cursor:pointer">
          Skip for now
        </button>
        <div style="margin-top:14px;font-size:11px;color:#9B9B9B;line-height:1.5">
          <i class="fas fa-shield-alt" style="color:#4CAF78;margin-right:4px"></i>Your location is only used locally — never stored or shared.
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);
}

function grantLocation() {
  const overlay = document.getElementById('loc-overlay');
  if (overlay) {
    overlay.innerHTML = `
      <div style="background:#fff;border-radius:24px;width:100%;max-width:360px;overflow:hidden;box-shadow:0 24px 80px rgba(0,0,0,0.35);text-align:center;padding:48px 28px">
        <div style="font-size:36px;margin-bottom:16px"><i class="fas fa-circle-notch fa-spin" style="color:#1B5E3B"></i></div>
        <div style="font-family:'DM Serif Display',serif;font-size:20px;color:#1A1A1A;margin-bottom:8px">Finding your location…</div>
        <div style="font-size:13px;color:#6B6B6B">Please allow location access in the browser prompt above</div>
      </div>
    `;
  }
  detectLocation(true);
}

function skipLocation() {
  const overlay = document.getElementById('loc-overlay');
  if (overlay) { overlay.style.opacity = '0'; overlay.style.transition = 'opacity 0.3s'; setTimeout(() => overlay.remove(), 300); }
  const profileWard = WARD_GEO.find(w => w.ward === (currentUser ? currentUser.ward : 42)) || WARD_GEO[0];
  applyWardInfo(profileWard);
  showToast('Using profile ward — Ward ' + profileWard.ward);
}

function dismissOverlay() {
  const overlay = document.getElementById('loc-overlay');
  if (overlay) { overlay.style.opacity = '0'; overlay.style.transition = 'opacity 0.3s'; setTimeout(() => overlay.remove(), 300); }
}

function showLocationBanner(status, area, ward, lat, lng) {
  const existing = document.getElementById('loc-banner');
  if (existing) existing.remove();
  const banner = document.createElement('div');
  banner.id = 'loc-banner';

  const mapsLink = (lat && lng)
    ? `<a href="https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=16/${lat}/${lng}" target="_blank" style="color:rgba(255,255,255,0.85);text-decoration:underline;margin-left:6px;font-size:11px">View on map ↗</a>`
    : '';

  const configs = {
    detecting:        { bg: '#1B4F8A', icon: 'fas fa-circle-notch fa-spin', msg: 'Detecting your location…', auto: false },
    success:          { bg: '#1B5E3B', icon: 'fas fa-check-circle',         msg: `📍 Located — ${area}, Ward ${ward}${mapsLink}`, auto: true },
    gps:              { bg: '#2E7D55', icon: 'fas fa-map-marker-alt',        msg: `📍 GPS detected — ${area} (showing nearest Ward ${ward})${mapsLink}`, auto: true },
    fallback:         { bg: '#C8941A', icon: 'fas fa-info-circle',           msg: `📍 Using profile ward — Ward ${ward}, ${area}`, auto: true },
    permission_denied:{ bg: '#C0392B', icon: 'fas fa-lock',
      msg: `🔒 Location access denied — <strong>click here to enable</strong> in your browser settings, then refresh`,
      auto: false, clickable: true },
    unavailable:      { bg: '#C8941A', icon: 'fas fa-exclamation-circle',    msg: `⚠️ Location unavailable — showing Ward ${ward}, ${area}`, auto: true },
    timeout:          { bg: '#C8941A', icon: 'fas fa-clock',                 msg: `⏱ Location timed out — showing Ward ${ward}, ${area} &nbsp;<button onclick="detectLocation()" style="background:rgba(255,255,255,0.2);border:none;color:#fff;padding:2px 8px;border-radius:4px;cursor:pointer;font-size:11px">Retry</button>`, auto: true },
  };

  const cfg = configs[status] || configs['fallback'];
  banner.style.cssText = `
    position:fixed;top:60px;left:0;right:0;z-index:90;
    background:${cfg.bg};color:#fff;
    padding:9px 20px;font-size:12px;font-weight:500;
    display:flex;align-items:center;gap:8px;
    transform:translateY(-44px);transition:transform 0.3s ease;
    cursor:${cfg.clickable ? 'pointer' : 'default'};
  `;
  if (cfg.clickable) {
    banner.title = 'Click to see how to enable location in your browser';
    banner.onclick = () => {
      alert('To enable location:\n\n• Chrome: Click the 🔒 icon in the address bar → Site settings → Location → Allow\n• Firefox: Click the location icon in the address bar → Allow\n• Safari: Settings → Safari → Location → Allow\n\nAfter allowing, refresh the page.');
    };
  }
  banner.innerHTML = `<i class="${cfg.icon}"></i> <span>${cfg.msg}</span>
    <button onclick="event.stopPropagation();document.getElementById('loc-banner').remove()" style="margin-left:auto;background:none;border:none;color:rgba(255,255,255,0.7);cursor:pointer;font-size:14px;flex-shrink:0"><i class="fas fa-times"></i></button>`;

  document.body.appendChild(banner);
  setTimeout(() => banner.style.transform = 'translateY(0)', 50);
  if (cfg.auto) {
    setTimeout(() => { if (banner.parentNode) banner.style.transform = 'translateY(-44px)'; setTimeout(() => { if (banner.parentNode) banner.remove(); }, 300); }, 5000);
  }
}
