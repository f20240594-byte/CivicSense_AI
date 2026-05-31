function applyWardInfo(ward) {
  if (currentUser) {
    currentUser.ward = ward.ward;
    currentUser.area = ward.area;
    currentUser.zone = ward.zone;
    currentUser.councillor = ward.councillor;
    sessionStorage.setItem('civicsense_user', JSON.stringify(currentUser));
  }
  // Update all UI elements that show ward info
  document.querySelector('.brand-text span').textContent = 'HYDERABAD · WARD ' + ward.ward;
  const wardPills = document.querySelectorAll('.ward-pill');
  if (wardPills[0]) wardPills[0].innerHTML = '<i class="fas fa-map-pin"></i> Ward ' + ward.ward + ' · GHMC ' + ward.zone;
  if (wardPills[1]) wardPills[1].innerHTML = '<i class="fas fa-user"></i> Cllr: ' + ward.councillor;
  updateWardInfo(ward);
}

function updateWardInfo(ward) {
  ward = ward || (WARD_GEO.find(w => w.ward === (currentUser ? currentUser.ward : 42)) || WARD_GEO[0]);
  // Update ward screen heading
  const wardTitle = document.querySelector('#screen-ward .screen-title');
  if (wardTitle) wardTitle.textContent = 'Ward ' + ward.ward + ' · ' + ward.area;
  // Update councillor name in ward screen
  const rcfName = document.querySelector('.rcf-name');
  if (rcfName) rcfName.textContent = ward.councillor;
  // Update ward sidebar card
  const sidebarWard = document.querySelector('.sidebar-card-header h4');
  if (sidebarWard) sidebarWard.textContent = 'Ward ' + ward.ward + ' · ' + ward.area;
  // Update local issues heading
  const issuesTitle = document.querySelector('.issues-header h3');
  if (issuesTitle) issuesTitle.textContent = 'Ward ' + ward.ward + ' issues';
}
