/* ═══════════════════════════════════════════════════════════
   auth.js — Login / signup modal, session management,
             profile dropdown
   ═══════════════════════════════════════════════════════════ */

let otpSent = false;

// ── Show the auth modal ───────────────────────────────────
function showAuthModal(mode) {
  mode = mode || 'login';
  const existing = document.getElementById('auth-modal');
  if (existing) existing.remove();

  const modal = document.createElement('div');
  modal.id = 'auth-modal';
  modal.style.cssText = `
    position:fixed; inset:0; z-index:999;
    background:rgba(0,0,0,0.55); backdrop-filter:blur(4px);
    display:flex; align-items:center; justify-content:center; padding:20px;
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
          <button onclick="showAuthModal('login')"  style="padding:5px 16px;border-radius:16px;border:none;font-family:'DM Sans',sans-serif;font-size:12px;font-weight:500;cursor:pointer;transition:all 0.2s;background:${mode==='login'?'rgba(255,255,255,0.2)':'none'};color:${mode==='login'?'#fff':'rgba(255,255,255,0.65)'}">Log In</button>
          <button onclick="showAuthModal('signup')" style="padding:5px 16px;border-radius:16px;border:none;font-family:'DM Sans',sans-serif;font-size:12px;font-weight:500;cursor:pointer;transition:all 0.2s;background:${mode==='signup'?'rgba(255,255,255,0.2)':'none'};color:${mode==='signup'?'#fff':'rgba(255,255,255,0.65)'}">Sign Up</button>
        </div>
      </div>
      <div style="padding:24px 28px 28px">
        ${mode === 'login' ? renderLoginForm() : renderSignupForm()}
      </div>
    </div>
  `;
  document.body.appendChild(modal);
}

// ── Login form HTML ───────────────────────────────────────
function renderLoginForm() {
  return `
    <p style="font-size:13px;color:#6B6B6B;margin-bottom:20px">Enter your registered mobile number to log in.</p>
    <label style="font-size:11px;font-weight:600;color:#3D3D3D;letter-spacing:0.04em;text-transform:uppercase;display:block;margin-bottom:6px">Mobile Number</label>
    <div style="display:flex;gap:8px;margin-bottom:16px">
      <div style="background:#F7F5F0;border:1px solid rgba(0,0,0,0.14);border-radius:10px;padding:11px 12px;font-size:13px;color:#3D3D3D;white-space:nowrap">+91</div>
      <input id="login-mobile" type="tel" placeholder="10-digit mobile number" maxlength="10"
        style="flex:1;border:1px solid rgba(0,0,0,0.14);border-radius:10px;padding:11px 14px;font-family:'DM Sans',sans-serif;font-size:13px;color:#1A1A1A;outline:none">
    </div>
    <div id="otp-section" style="display:none;margin-bottom:16px">
      <label style="font-size:11px;font-weight:600;color:#3D3D3D;letter-spacing:0.04em;text-transform:uppercase;display:block;margin-bottom:6px">OTP</label>
      <input id="login-otp" type="text" placeholder="Enter 6-digit OTP" maxlength="6"
        style="width:100%;border:1px solid rgba(0,0,0,0.14);border-radius:10px;padding:11px 14px;font-family:'DM Sans',sans-serif;font-size:13px;color:#1A1A1A;outline:none">
      <div style="font-size:11px;color:#1B5E3B;margin-top:6px">Demo OTP: <strong>123456</strong></div>
    </div>
    <button id="login-btn" onclick="handleLogin()"
      style="width:100%;padding:13px;background:#1B5E3B;color:#fff;border:none;border-radius:10px;font-family:'DM Sans',sans-serif;font-size:14px;font-weight:600;cursor:pointer">Send OTP</button>
    <div style="text-align:center;margin-top:14px;font-size:12px;color:#9B9B9B">
      Demo numbers:
      <span style="color:#1B5E3B;cursor:pointer;font-weight:500" onclick="document.getElementById('login-mobile').value='9876543210'">9876543210</span> ·
      <span style="color:#1B5E3B;cursor:pointer;font-weight:500" onclick="document.getElementById('login-mobile').value='9000011111'">9000011111</span> ·
      <span style="color:#1B5E3B;cursor:pointer;font-weight:500" onclick="document.getElementById('login-mobile').value='9000022222'">9000022222</span>
    </div>
  `;
}

// ── Signup form HTML ──────────────────────────────────────
function renderSignupForm() {
  return `
    <p style="font-size:13px;color:#6B6B6B;margin-bottom:18px">Create your CivicSense AI account to access personalised schemes and ward info.</p>
    <div style="display:grid;gap:12px">
      <div>
        <label style="font-size:11px;font-weight:600;color:#3D3D3D;letter-spacing:0.04em;text-transform:uppercase;display:block;margin-bottom:5px">Full Name</label>
        <input id="su-name" type="text" placeholder="Your full name"
          style="width:100%;border:1px solid rgba(0,0,0,0.14);border-radius:10px;padding:10px 14px;font-family:'DM Sans',sans-serif;font-size:13px;color:#1A1A1A;outline:none">
      </div>
      <div>
        <label style="font-size:11px;font-weight:600;color:#3D3D3D;letter-spacing:0.04em;text-transform:uppercase;display:block;margin-bottom:5px">Mobile Number</label>
        <input id="su-mobile" type="tel" placeholder="10-digit mobile number" maxlength="10"
          style="width:100%;border:1px solid rgba(0,0,0,0.14);border-radius:10px;padding:10px 14px;font-family:'DM Sans',sans-serif;font-size:13px;color:#1A1A1A;outline:none">
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
        <div>
          <label style="font-size:11px;font-weight:600;color:#3D3D3D;letter-spacing:0.04em;text-transform:uppercase;display:block;margin-bottom:5px">Occupation</label>
          <select id="su-occ" style="width:100%;border:1px solid rgba(0,0,0,0.14);border-radius:10px;padding:10px 14px;font-family:'DM Sans',sans-serif;font-size:13px;color:#1A1A1A;outline:none;background:#fff">
            <option>Farmer</option><option>Teacher</option><option>Street Vendor</option>
            <option>Government Employee</option><option>Private Employee</option>
            <option>Self Employed</option><option>Other</option>
          </select>
        </div>
        <div>
          <label style="font-size:11px;font-weight:600;color:#3D3D3D;letter-spacing:0.04em;text-transform:uppercase;display:block;margin-bottom:5px">District</label>
          <select id="su-district" style="width:100%;border:1px solid rgba(0,0,0,0.14);border-radius:10px;padding:10px 14px;font-family:'DM Sans',sans-serif;font-size:13px;color:#1A1A1A;outline:none;background:#fff">
            <option>Hyderabad</option><option>Medchal</option><option>Rangareddy</option>
            <option>Sangareddy</option><option>Warangal</option><option>Karimnagar</option>
          </select>
        </div>
      </div>
      <button onclick="handleSignup()"
        style="width:100%;padding:13px;background:#1B5E3B;color:#fff;border:none;border-radius:10px;font-family:'DM Sans',sans-serif;font-size:14px;font-weight:600;cursor:pointer;margin-top:4px">
        Create Account →
      </button>
    </div>
  `;
}

// ── Login handler (OTP flow) ──────────────────────────────
function handleLogin() {
  const mobile = (document.getElementById('login-mobile').value || '').trim();
  const btn    = document.getElementById('login-btn');

  if (!otpSent) {
    if (mobile.length !== 10) { showToast('⚠️ Please enter a valid 10-digit mobile number'); return; }
    document.getElementById('otp-section').style.display = 'block';
    btn.textContent = 'Verify OTP & Log In';
    otpSent = true;
    showToast('📱 OTP sent to +91-' + mobile + ' (Demo: 123456)');
    return;
  }

  const otp = (document.getElementById('login-otp').value || '').trim();
  if (otp !== '123456') { showToast('⚠️ Incorrect OTP. Demo OTP is 123456'); return; }

  const user = USERS_DB.find(u => u.mobile === mobile);
  if (!user) { showToast('⚠️ Number not registered. Please sign up.'); return; }
  loginUser(user);
}

// ── Signup handler ────────────────────────────────────────
function handleSignup() {
  const name     = (document.getElementById('su-name').value   || '').trim();
  const mobile   = (document.getElementById('su-mobile').value || '').trim();
  const occ      = document.getElementById('su-occ').value;
  const district = document.getElementById('su-district').value;

  if (!name || mobile.length !== 10) {
    showToast('⚠️ Please fill name and a valid mobile number');
    return;
  }

  const initials = name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
  const newUser  = {
    mobile, name, initials,
    occupation: occ, income: 'N/A', land: '0 acres', district,
    ward: 42, zone: 'Zone 3', councillor: 'Mohd. Rashid Khan', area: 'Banjara Hills',
  };
  loginUser(newUser);
}

// ── Shared login finaliser ────────────────────────────────
function loginUser(user) {
  currentUser = user;
  sessionStorage.setItem('civicsense_user', JSON.stringify(user));
  const modal = document.getElementById('auth-modal');
  if (modal) modal.remove();
  otpSent = false;
  showApp();
  detectLocation();
  showToast('✓ Welcome, ' + user.name.split(' ')[0] + '! Detecting your ward…');
}

// ── Logout ────────────────────────────────────────────────
function logout() {
  currentUser = null;
  sessionStorage.removeItem('civicsense_user');
  closeProfileDropdown();
  showAuthModal('login');
}

// ── Update UI after login ─────────────────────────────────
function showApp() {
  if (!currentUser) return;
  document.querySelector('.user-avatar').textContent     = currentUser.initials;
  document.querySelector('.user-chip span').textContent  = currentUser.name.split(' ')[0];
  document.querySelector('.brand-text span').textContent = 'HYDERABAD · WARD ' + currentUser.ward;

  const wardPills = document.querySelectorAll('.ward-pill');
  if (wardPills[0]) wardPills[0].innerHTML = '<i class="fas fa-map-pin"></i> Ward ' + currentUser.ward + ' · GHMC ' + currentUser.zone;
  if (wardPills[1]) wardPills[1].innerHTML = '<i class="fas fa-user"></i> Cllr: ' + currentUser.councillor;

  updateWardInfo();
  showScreen('home');
}

// ── Profile dropdown ──────────────────────────────────────
function toggleProfileDropdown() {
  let dd = document.getElementById('profile-dd');
  if (dd) { dd.remove(); return; }
  if (!currentUser) return;

  dd = document.createElement('div');
  dd.id = 'profile-dd';
  dd.style.cssText = `
    position:fixed; top:60px; right:12px; z-index:300;
    background:#fff; border:1px solid rgba(0,0,0,0.1); border-radius:14px;
    box-shadow:0 8px 32px rgba(0,0,0,0.14); width:240px; overflow:hidden;
  `;
  dd.innerHTML = `
    <div style="background:#1B5E3B;padding:16px">
      <div style="display:flex;align-items:center;gap:10px">
        <div style="width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,0.2);display:flex;align-items:center;justify-content:center;font-size:15px;font-weight:600;color:#fff">${currentUser.initials}</div>
        <div>
          <div style="color:#fff;font-size:13px;font-weight:600">${currentUser.name}</div>
          <div style="color:rgba(255,255,255,0.65);font-size:11px">${currentUser.occupation} · Ward ${currentUser.ward}</div>
        </div>
      </div>
    </div>
    <div style="padding:10px 8px">
      <div style="padding:8px 12px;border-radius:8px;font-size:12px;color:#3D3D3D;display:flex;gap:8px;align-items:center">
        <i class="fas fa-map-marker-alt" style="color:#1B5E3B;width:14px"></i> ${currentUser.area}, Ward ${currentUser.ward}
      </div>
      <div style="padding:8px 12px;border-radius:8px;font-size:12px;color:#3D3D3D;display:flex;gap:8px;align-items:center">
        <i class="fas fa-briefcase" style="color:#1B5E3B;width:14px"></i> ${currentUser.occupation} · ${currentUser.district}
      </div>
      <div style="padding:8px 12px;border-radius:8px;font-size:12px;color:#3D3D3D;display:flex;gap:8px;align-items:center">
        <i class="fas fa-phone" style="color:#1B5E3B;width:14px"></i> +91-${currentUser.mobile}
      </div>
      <hr style="border:none;border-top:1px solid rgba(0,0,0,0.07);margin:6px 0">
      <div onclick="detectLocation()"
        style="padding:8px 12px;border-radius:8px;font-size:12px;color:#1B5E3B;font-weight:500;cursor:pointer;display:flex;gap:8px;align-items:center"
        onmouseover="this.style.background='#F0F7F3'" onmouseout="this.style.background='none'">
        <i class="fas fa-crosshairs" style="width:14px"></i> Re-detect location
      </div>
      <div onclick="showAuthModal('signup')"
        style="padding:8px 12px;border-radius:8px;font-size:12px;color:#3D3D3D;cursor:pointer;display:flex;gap:8px;align-items:center"
        onmouseover="this.style.background='#F7F5F0'" onmouseout="this.style.background='none'">
        <i class="fas fa-user-edit" style="color:#6B6B6B;width:14px"></i> Edit profile
      </div>
      <div onclick="logout()"
        style="padding:8px 12px;border-radius:8px;font-size:12px;color:#C0392B;cursor:pointer;display:flex;gap:8px;align-items:center"
        onmouseover="this.style.background='#FDECEA'" onmouseout="this.style.background='none'">
        <i class="fas fa-sign-out-alt" style="width:14px"></i> Log out
      </div>
    </div>
  `;
  document.body.appendChild(dd);
  setTimeout(() => document.addEventListener('click', closeOnOutsideClick), 10);
}

function closeProfileDropdown() {
  const dd = document.getElementById('profile-dd');
  if (dd) dd.remove();
}

function closeOnOutsideClick(e) {
  const dd   = document.getElementById('profile-dd');
  const chip = document.querySelector('.user-chip');
  if (dd && !dd.contains(e.target) && chip && !chip.contains(e.target)) {
    dd.remove();
    document.removeEventListener('click', closeOnOutsideClick);
  }
}
