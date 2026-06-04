// Shared runtime state for the CivicSense browser app.
const currentUser = null;
const appState = { screen: 'home', lang: 'en' };

// API Configuration
const API_CONFIG = {
  BASE_URL: window.location.hostname === 'localhost' ? 'http://localhost:8000' : window.location.origin,
  TIMEOUT: 30000 // 30 seconds
};
