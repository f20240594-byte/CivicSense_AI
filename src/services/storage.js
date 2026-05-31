const StorageService = {
  getUser() {
    try { return JSON.parse(sessionStorage.getItem('civicsense_user') || 'null'); }
    catch (_) { return null; }
  },
  setUser(user) { sessionStorage.setItem('civicsense_user', JSON.stringify(user)); },
  clearUser() { sessionStorage.removeItem('civicsense_user'); }
};
