function updateLocationCard(area, lat, lng, ward) {
  // Update the location card inside the complaint form in real time
  const locText = document.querySelector('.loc-text');
  const locSub  = document.querySelector('.loc-sub');
  if (locText) locText.textContent = area;
  if (locSub && lat && lng) locSub.textContent = 'Ward ' + ward + ' · ' + lat.toFixed(4) + '°N, ' + lng.toFixed(4) + '°E';
  // Wire up the refresh button
  const locRefresh = document.querySelector('.loc-refresh');
  if (locRefresh) locRefresh.onclick = () => detectLocation(false);
}

function detectLocation(fromOverlay) {
  if (!navigator.geolocation) {
    dismissOverlay();
    showToast('Geolocation not supported — using profile ward');
    return;
  }
  if (!fromOverlay) showLocationBanner('detecting');

  navigator.geolocation.getCurrentPosition(
    async (pos) => {
      const { latitude: lat, longitude: lng } = pos.coords;

      // 1. Try to match WARD_GEO bounding boxes
      const matched = WARD_GEO.find(w => lat >= w.latMin && lat <= w.latMax && lng >= w.lngMin && lng <= w.lngMax);

      // 2. Reverse geocode via Nominatim for real address
      let realArea = null;
      try {
        const resp = await fetch(
          `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json&addressdetails=1`,
          { headers: { 'Accept-Language': 'en' } }
        );
        const geo = await resp.json();
        const a = geo.address || {};
        realArea = a.neighbourhood || a.suburb || a.quarter || a.city_district || a.county || a.city || null;
        if (realArea && (a.city || a.town) && !realArea.includes(a.city || a.town)) {
          realArea = realArea + ', ' + (a.city || a.town);
        }
      } catch (e) { /* silent fallback */ }

      dismissOverlay();

      if (matched) {
        applyWardInfo(matched);
        const displayArea = realArea || matched.area;
        updateLocationCard(displayArea, lat, lng, matched.ward);
        showLocationBanner('success', displayArea, matched.ward, lat, lng);
      } else {
        const profileWard = WARD_GEO.find(w => w.ward === (currentUser ? currentUser.ward : 42)) || WARD_GEO[0];
        applyWardInfo(profileWard);
        const displayArea = realArea || profileWard.area;
        updateLocationCard(displayArea, lat, lng, profileWard.ward);
        showLocationBanner('gps', displayArea, profileWard.ward, lat, lng);
      }
    },
    (err) => {
      dismissOverlay();
      const profileWard = WARD_GEO.find(w => w.ward === (currentUser ? currentUser.ward : 42)) || WARD_GEO[0];
      applyWardInfo(profileWard);
      const status = err.code === 1 ? 'permission_denied' : err.code === 2 ? 'unavailable' : 'timeout';
      showLocationBanner(status, profileWard.area, profileWard.ward);
    },
    { timeout: 10000, maximumAge: 60000, enableHighAccuracy: true }
  );
}
