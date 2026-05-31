let otpSent = false;

function handleLogin() {
  const mobile = (document.getElementById('login-mobile').value || '').trim();
  const btn = document.getElementById('login-btn');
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

function handleSignup() {
  const name = (document.getElementById('su-name').value || '').trim();
  const mobile = (document.getElementById('su-mobile').value || '').trim();
  const occ = document.getElementById('su-occ').value;
  const district = document.getElementById('su-district').value;
  const wardNum = parseInt(document.getElementById('su-ward').value) || 42;
  if (!name || mobile.length !== 10) { showToast('⚠️ Please fill name and a valid mobile number'); return; }
  const initials = name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
  const wardInfo = WARD_GEO.find(w => w.ward === wardNum) || WARD_GEO.find(w => w.ward === 42);
  const newUser = { mobile, name, initials, occupation: occ, income: 'N/A', land: '0 acres', district, ward: wardInfo.ward, zone: wardInfo.zone, councillor: wardInfo.councillor, area: wardInfo.area };
  loginUser(newUser);
}
