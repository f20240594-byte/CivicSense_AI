function init() {
  const saved = sessionStorage.getItem('civicsense_user');
  if (saved) {
    currentUser = JSON.parse(saved);
    showApp();
    requestLocationUber();
  } else {
    // AUTO-LOGIN with demo user (Ravi Kumar) to remove blank pop-up
    currentUser = USERS_DB[0];
    sessionStorage.setItem('civicsense_user', JSON.stringify(currentUser));
    showApp();
    requestLocationUber();
  }
}

function showAuthModal(mode) {
  mode = mode || 'login';
  const existing = document.getElementById('auth-modal');
  if (existing) existing.remove();

  const modal = document.createElement('div');
  modal.id = 'auth-modal';
  modal.style.cssText = `
    position:fixed;inset:0;z-index:999;
    background:rgba(0,0,0,0.55);backdrop-filter:blur(4px);
    display:flex;align-items:center;justify-content:center;padding:20px;
  `;
  modal.innerHTML = `
    <div style="background:#fff;border-radius:20px;width:100%;max-width:400px;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,0.25)">
      <div style="background:#1B5E3B;padding:28px 28px 22px">
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px">
          <div style="width:36px;height:36px;background:rgba(255,255,255,0.15);border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:16px;color:#fff;font-family:'DM Serif Display',serif">CS</div>
          <div>
            <div style="color:#fff;font-size:15px;font-weight:600">CivicSense AI</div>
            <div style="color:rgba(255,255,255,0.6);font-size:11px">Hyderabad · Telangana</div>
          </div>
        </div>
        <div style="display:flex;gap:4px;background:rgba(255,255,255,0.1);border-radius:20px;padding:3px;width:fit-content">
          <button id="auth-tab-login" onclick="showAuthModal('login')" style="padding:5px 16px;border-radius:16px;border:none;font-family:'DM Sans',sans-serif;font-size:12px;font-weight:500;cursor:pointer;transition:all 0.2s;background:${mode==='login'?'rgba(255,255,255,0.2)':'none'};color:${mode==='login'?'#fff':'rgba(255,255,255,0.65)'}">Log In</button>
          <button id="auth-tab-signup" onclick="showAuthModal('signup')" style="padding:5px 16px;border-radius:16px;border:none;font-family:'DM Sans',sans-serif;font-size:12px;font-weight:500;cursor:pointer;transition:all 0.2s;background:${mode==='signup'?'rgba(255,255,255,0.2)':'none'};color:${mode==='signup'?'#fff':'rgba(255,255,255,0.65)'}">Sign Up</button>
        </div>
      </div>
      <div style="padding:24px 28px 28px">
        ${mode === 'login' ? renderLoginForm() : renderSignupForm()}
      </div>
    </div>
  `;
  document.body.appendChild(modal);
  if (mode === 'signup') setTimeout(populateWardSelect, 10);
}

function renderLoginForm() {
  return `
    <p style="font-size:13px;color:#6B6B6B;margin-bottom:20px">Enter your registered mobile number to log in.</p>
    <label style="font-size:11px;font-weight:600;color:#3D3D3D;letter-spacing:0.04em;text-transform:uppercase;display:block;margin-bottom:6px">Mobile Number</label>
    <div style="display:flex;gap:8px;margin-bottom:16px">
      <div style="background:#F7F5F0;border:1px solid rgba(0,0,0,0.14);border-radius:10px;padding:11px 12px;font-size:13px;color:#3D3D3D;white-space:nowrap">+91</div>
      <input id="login-mobile" type="tel" placeholder="10-digit mobile number" style="flex:1;border:1px solid rgba(0,0,0,0.14);border-radius:10px;padding:11px 14px;font-family:'DM Sans',sans-serif;font-size:13px;color:#1A1A1A;outline:none" maxlength="10">
    </div>
    <div id="otp-section" style="display:none;margin-bottom:16px">
      <label style="font-size:11px;font-weight:600;color:#3D3D3D;letter-spacing:0.04em;text-transform:uppercase;display:block;margin-bottom:6px">OTP</label>
      <input id="login-otp" type="text" placeholder="Enter 6-digit OTP" style="width:100%;border:1px solid rgba(0,0,0,0.14);border-radius:10px;padding:11px 14px;font-family:'DM Sans',sans-serif;font-size:13px;color:#1A1A1A;outline:none" maxlength="6">
      <div style="font-size:11px;color:#1B5E3B;margin-top:6px">Demo OTP: <strong>123456</strong></div>
    </div>
    <button id="login-btn" onclick="handleLogin()" style="width:100%;padding:13px;background:#1B5E3B;color:#fff;border:none;border-radius:10px;font-family:'DM Sans',sans-serif;font-size:14px;font-weight:600;cursor:pointer">Send OTP</button>
    <div style="text-align:center;margin-top:14px;font-size:12px;color:#9B9B9B">
      Demo numbers: <span style="color:#1B5E3B;cursor:pointer;font-weight:500" onclick="document.getElementById('login-mobile').value='9876543210'">9876543210</span> · 
      <span style="color:#1B5E3B;cursor:pointer;font-weight:500" onclick="document.getElementById('login-mobile').value='9000011111'">9000011111</span> · 
      <span style="color:#1B5E3B;cursor:pointer;font-weight:500" onclick="document.getElementById('login-mobile').value='9000022222'">9000022222</span>
    </div>
  `;
}

function renderSignupForm() {
  return `
    <p style="font-size:13px;color:#6B6B6B;margin-bottom:18px">Create your CivicSense AI account to access personalised schemes and ward info.</p>
    <div style="display:grid;gap:12px">
      <div>
        <label style="font-size:11px;font-weight:600;color:#3D3D3D;letter-spacing:0.04em;text-transform:uppercase;display:block;margin-bottom:5px">Full Name</label>
        <input id="su-name" type="text" placeholder="Your full name" style="width:100%;border:1px solid rgba(0,0,0,0.14);border-radius:10px;padding:10px 14px;font-family:'DM Sans',sans-serif;font-size:13px;color:#1A1A1A;outline:none">
      </div>
      <div>
        <label style="font-size:11px;font-weight:600;color:#3D3D3D;letter-spacing:0.04em;text-transform:uppercase;display:block;margin-bottom:5px">Mobile Number</label>
        <input id="su-mobile" type="tel" placeholder="10-digit mobile number" style="width:100%;border:1px solid rgba(0,0,0,0.14);border-radius:10px;padding:10px 14px;font-family:'DM Sans',sans-serif;font-size:13px;color:#1A1A1A;outline:none" maxlength="10">
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
        <div>
          <label style="font-size:11px;font-weight:600;color:#3D3D3D;letter-spacing:0.04em;text-transform:uppercase;display:block;margin-bottom:5px">Occupation</label>
          <select id="su-occ" style="width:100%;border:1px solid rgba(0,0,0,0.14);border-radius:10px;padding:10px 14px;font-family:'DM Sans',sans-serif;font-size:13px;color:#1A1A1A;outline:none;background:#fff">
            <option>Farmer</option><option>Teacher</option><option>Street Vendor</option><option>Government Employee</option><option>Private Employee</option><option>Self Employed</option><option>Other</option>
          </select>
        </div>
        <div>
          <label style="font-size:11px;font-weight:600;color:#3D3D3D;letter-spacing:0.04em;text-transform:uppercase;display:block;margin-bottom:5px">District</label>
          <select id="su-district" style="width:100%;border:1px solid rgba(0,0,0,0.14);border-radius:10px;padding:10px 14px;font-family:'DM Sans',sans-serif;font-size:13px;color:#1A1A1A;outline:none;background:#fff">
            <option>Hyderabad</option><option>Medchal</option><option>Rangareddy</option><option>Sangareddy</option><option>Warangal</option><option>Karimnagar</option>
          </select>
        </div>
      </div>
      <div>
        <label style="font-size:11px;font-weight:600;color:#3D3D3D;letter-spacing:0.04em;text-transform:uppercase;display:block;margin-bottom:5px">Ward (All 300 GHMC Wards)</label>
        <select id="su-ward" onchange="onWardSelect(this.value)" style="width:100%;border:1px solid rgba(0,0,0,0.14);border-radius:10px;padding:10px 14px;font-family:'DM Sans',sans-serif;font-size:13px;color:#1A1A1A;outline:none;background:#fff">
          <option value="">Loading wards...</option>
        </select>
      </div>
      <button onclick="handleSignup()" style="width:100%;padding:13px;background:#1B5E3B;color:#fff;border:none;border-radius:10px;font-family:'DM Sans',sans-serif;font-size:14px;font-weight:600;cursor:pointer;margin-top:4px">Create Account →</button>
    </div>
  `;
}

function populateWardSelect() {
  const sel = document.getElementById('su-ward');
  if (!sel) return;
  sel.innerHTML = '<option value="">Select your ward…</option>' +
    WARD_GEO.slice().sort((a,b) => a.ward - b.ward).map(w =>
      '<option value="' + w.ward + '">Ward ' + w.ward + ' — ' + w.area + ' (' + w.zone + ')</option>'
    ).join('');
}

function onWardSelect(wardNum) {
  const w = WARD_GEO.find(x => x.ward === parseInt(wardNum));
  if (w) showToast('\u{1F4CD} Ward ' + w.ward + ' · ' + w.area + ' · ' + w.zone);
}

function loginUser(user) {
  currentUser = user;
  sessionStorage.setItem('civicsense_user', JSON.stringify(user));
  const modal = document.getElementById('auth-modal');
  if (modal) modal.remove();
  otpSent = false;
  showApp();
  showToast('✓ Welcome, ' + user.name.split(' ')[0] + '!');
  setTimeout(() => requestLocationUber(), 400);
}

function logout() {
  currentUser = null;
  sessionStorage.removeItem('civicsense_user');
  closeProfileDropdown();
  showAuthModal('login');
}

function showApp() {
  if (!currentUser) return;
  // Update topbar user chip
  document.querySelector('.user-avatar').textContent = currentUser.initials;
  document.querySelector('.user-chip span').textContent = currentUser.name.split(' ')[0];
  // Update brand subtitle
  document.querySelector('.brand-text span').textContent = 'HYDERABAD · WARD ' + currentUser.ward;
  // Update hero ward row
  const wardPills = document.querySelectorAll('.ward-pill');
  if (wardPills[0]) wardPills[0].innerHTML = '<i class="fas fa-map-pin"></i> Ward ' + currentUser.ward + ' · GHMC ' + currentUser.zone;
  if (wardPills[1]) wardPills[1].innerHTML = '<i class="fas fa-user"></i> Cllr: ' + currentUser.councillor;
  // Update ward page
  updateWardInfo();
  // Show main app
  document.querySelector('.topbar').style.display = 'flex';
  document.querySelector('.main').style.display = 'block';
  showScreen('home');
}
