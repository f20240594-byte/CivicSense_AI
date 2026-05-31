function toggleProfileDropdown() {
  let dd = document.getElementById('profile-dd');
  if (dd) { dd.remove(); return; }
  if (!currentUser) return;
  dd = document.createElement('div');
  dd.id = 'profile-dd';
  dd.style.cssText = `
    position:fixed;top:60px;right:12px;z-index:300;
    background:#fff;border:1px solid rgba(0,0,0,0.1);border-radius:14px;
    box-shadow:0 8px 32px rgba(0,0,0,0.14);width:240px;overflow:hidden;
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
      <div style="padding:8px 12px;border-radius:8px;font-size:12px;color:#3D3D3D;display:flex;gap:8px;align-items:center"><i class="fas fa-map-marker-alt" style="color:#1B5E3B;width:14px"></i> ${currentUser.area}, Ward ${currentUser.ward}</div>
      <div style="padding:8px 12px;border-radius:8px;font-size:12px;color:#3D3D3D;display:flex;gap:8px;align-items:center"><i class="fas fa-briefcase" style="color:#1B5E3B;width:14px"></i> ${currentUser.occupation} · ${currentUser.district}</div>
      <div style="padding:8px 12px;border-radius:8px;font-size:12px;color:#3D3D3D;display:flex;gap:8px;align-items:center"><i class="fas fa-phone" style="color:#1B5E3B;width:14px"></i> +91-${currentUser.mobile}</div>
      <hr style="border:none;border-top:1px solid rgba(0,0,0,0.07);margin:6px 0">
      <div onclick="detectLocation()" style="padding:8px 12px;border-radius:8px;font-size:12px;color:#1B5E3B;font-weight:500;cursor:pointer;display:flex;gap:8px;align-items:center" onmouseover="this.style.background='#F0F7F3'" onmouseout="this.style.background='none'"><i class="fas fa-crosshairs" style="width:14px"></i> Re-detect location</div>
      <div onclick="showAuthModal('signup')" style="padding:8px 12px;border-radius:8px;font-size:12px;color:#3D3D3D;cursor:pointer;display:flex;gap:8px;align-items:center" onmouseover="this.style.background='#F7F5F0'" onmouseout="this.style.background='none'"><i class="fas fa-user-edit" style="color:#6B6B6B;width:14px"></i> Edit profile</div>
      <div onclick="logout()" style="padding:8px 12px;border-radius:8px;font-size:12px;color:#C0392B;cursor:pointer;display:flex;gap:8px;align-items:center" onmouseover="this.style.background='#FDECEA'" onmouseout="this.style.background='none'"><i class="fas fa-sign-out-alt" style="width:14px"></i> Log out</div>
    </div>
  `;
  document.body.appendChild(dd);
  setTimeout(() => document.addEventListener('click', closeOnOutsideClick), 10);
}

function closeProfileDropdown() { const dd = document.getElementById('profile-dd'); if (dd) dd.remove(); }

function closeOnOutsideClick(e) {
  const dd = document.getElementById('profile-dd');
  const chip = document.querySelector('.user-chip');
  if (dd && !dd.contains(e.target) && chip && !chip.contains(e.target)) {
    dd.remove(); document.removeEventListener('click', closeOnOutsideClick);
  }
}
