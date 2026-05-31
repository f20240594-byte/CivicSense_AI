const ApiService = {
  async reverseGeocode(lat, lng) {
    const resp = await fetch('https://nominatim.openstreetmap.org/reverse?format=json&lat=' + lat + '&lon=' + lng + '&zoom=18&addressdetails=1');
    return resp.json();
  }
};
